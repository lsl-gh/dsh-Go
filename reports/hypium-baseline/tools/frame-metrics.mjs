#!/usr/bin/env node
// frame-metrics.mjs: 从 Hypium 数据采集生成的 <action_id>.sys.db（trace_streamer SQLite）提取逐帧指标。
// 用法：
//   node reports/hypium-baseline/tools/frame-metrics.mjs <id>.sys.db [--out out.frames.json] [--jsonl out.frames.jsonl] [--label 名称] [--budget-hz 90]
//   目录输入：递归处理目录下所有 *.sys.db，逐个生成同名 .frames.json/.frames.jsonl（--out 仅单文件时可用）。
// 口径（与 reports/perf/baseline.md、reports/perf/animation-hotspots.md、perf-trace-metrics.mjs 一致）：
//   - 帧数 frames = flutter::GPURasterizer::Draw B 事件数（每个 Draw 一行）
//   - 帧生成时间 raster_ms = GPURasterizer::Draw B→E 时长；build_ms = UI 线程 flutter::Animator::BeginFrame B→E 时长（含 build/layout/paint）
//   - 帧间距 interval_ms = 相邻 Draw B 起点时间差（全量，不剔除任何间隔）
//   - jank = interval_ms > 帧预算（90Hz=11.111ms，60Hz=16.667ms）；另记录 PipelineFull 丢帧数
//   - raster 阶段：flush_ms = Draw 子树内 GrDirectContext::flushAndSubmit 合计；encode_ms = SurfaceFrame::Encode；submit_ms = SurfaceFrame::Submit；draw_to_surfaces_ms = Rasterizer::DrawToSurfaces；submit_view_ms = OHOSWindowingViewEmbedder::SubmitFlutterView（无则 null）
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const BUDGET_90 = 1000 / 90;
const BUDGET_60 = 1000 / 60;

function arg(name, def = null) {
  const i = process.argv.indexOf(name);
  return i >= 0 && i + 1 < process.argv.length ? process.argv[i + 1] : def;
}
const positional = [];
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) { i++; continue; }
  positional.push(a);
}
if (!positional.length) {
  console.error('usage: frame-metrics.mjs <file.sys.db|dir> [--out x.frames.json] [--jsonl x.frames.jsonl] [--label name] [--budget-hz 90]');
  process.exit(2);
}
const outArg = arg('--out');
const jsonlArg = arg('--jsonl');
const label = arg('--label', '');
const budgetHz = Number(arg('--budget-hz', '90')) || 90;
const budgetMs = 1000 / budgetHz;

function percentile(values, p) {
  const sorted = values.slice().sort((a, b) => a - b);
  if (!sorted.length) return null;
  const pos = (sorted.length - 1) * p;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}
const r2 = (v) => v == null || Number.isNaN(v) ? null : Math.round(v * 100) / 100;
const r3 = (v) => v == null || Number.isNaN(v) ? null : Math.round(v * 1000) / 1000;
function stats(values) {
  if (!values.length) return { count: 0, p50_ms: null, p90_ms: null, p99_ms: null, max_ms: null, mean_ms: null, over_budget_pct: null, jank_frames: 0 };
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  return {
    count: values.length,
    p50_ms: r2(percentile(values, 0.5)),
    p90_ms: r2(percentile(values, 0.9)),
    p99_ms: r2(percentile(values, 0.99)),
    max_ms: r2(Math.max(...values)),
    mean_ms: r2(mean),
    over_budget_pct: r2((values.filter((x) => x > budgetMs).length / values.length) * 100),
    jank_frames: values.filter((x) => x > budgetMs).length,
  };
}
function cleanName(raw) {
  let s = String(raw || '');
  if (s.startsWith('H:')) s = s.slice(2);
  const pipe = s.indexOf('|');
  if (pipe >= 0) s = s.slice(0, pipe);
  return s.trim();
}
function frameNo(name) {
  const m = /frame_number:(\d+)/.exec(name);
  return m ? Number(m[1]) : null;
}
function sha256File(p) {
  const h = crypto.createHash('sha256');
  h.update(fs.readFileSync(p));
  return h.digest('hex');
}

function analyze(dbPath) {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  const rows = db.prepare('SELECT id, ts, dur, callid, name, parent_id FROM callstack').all();
  const threads = db.prepare('SELECT id, tid, name FROM thread').all();
  db.close();
  const threadName = new Map(threads.map((t) => [t.id, t.name]));
  const byId = new Map(rows.map((r) => [r.id, r]));
  const norm = rows.map((r) => ({ ...r, nm: cleanName(r.name) }));
  const is = (r, re) => re.test(r.nm);
  const draws = norm.filter((r) => is(r, /^flutter::GPURasterizer::Draw$/)).sort((a, b) => a.ts - b.ts);
  const begins = norm.filter((r) => is(r, /^flutter::Animator::BeginFrame/)).sort((a, b) => a.ts - b.ts);
  const renders = norm.filter((r) => is(r, /^flutter::Animator::Render/)).sort((a, b) => a.ts - b.ts);
  const pipelineFulls = norm.filter((r) => is(r, /^flutter::PipelineFull$/));
  const doDraws = norm.filter((r) => is(r, /^flutter::Rasterizer::DoDraw/)).sort((a, b) => a.ts - b.ts);

  const childOfDraw = new Map();
  for (const d of draws) childOfDraw.set(d.id, []);
  for (const r of norm) {
    let p = r.parent_id;
    let guard = 0;
    while (p && p !== 4294967295 && guard++ < 16) {
      if (childOfDraw.has(p)) { childOfDraw.get(p).push(r); break; }
      const pr = byId.get(p);
      p = pr ? pr.parent_id : null;
    }
  }
  const beginByFrame = new Map(), renderByFrame = new Map();
  for (const b of begins) { const n = frameNo(b.nm); if (n != null) beginByFrame.set(n, b); }
  for (const b of renders) { const n = frameNo(b.nm); if (n != null) renderByFrame.set(n, b); }

  const firstTs = draws.length ? draws[0].ts : (begins.length ? begins[0].ts : 0);
  const perFrame = draws.map((d, i) => {
    const kids = childOfDraw.get(d.id) || [];
    const dd = kids.find((k) => /^flutter::Rasterizer::DoDraw/.test(k.nm)) || doDraws.find((k) => k.ts >= d.ts && k.ts <= d.ts + Math.max(d.dur, 1));
    let fn = dd ? frameNo(dd.nm) : null;
    let begin = fn != null ? beginByFrame.get(fn) : null;
    let render = fn != null ? renderByFrame.get(fn) : null;
    if (!begin) {
      for (let j = begins.length - 1; j >= 0; j--) { if (begins[j].ts <= d.ts) { begin = begins[j]; break; } }
    }
    if (!render) {
      for (let j = renders.length - 1; j >= 0; j--) { if (renders[j].ts <= d.ts) { render = renders[j]; break; } }
    }
    const sumKids = (re) => kids.filter((k) => re.test(k.nm)).reduce((a, k) => a + k.dur / 1e6, 0);
    const flushMs = sumKids(/^flutter::GrDirectContext::flushAndSubmit/);
    const encodeMs = sumKids(/^flutter::SurfaceFrame::Encode/);
    const submitMs = sumKids(/^flutter::SurfaceFrame::Submit/);
    const dtsMs = sumKids(/^flutter::Rasterizer::DrawToSurfaces/);
    const submitViewMs = sumKids(/^OHOSWindowingViewEmbedder::SubmitFlutterView/);
    const intervalMs = i === 0 ? null : (d.ts - draws[i - 1].ts) / 1e6;
    return {
      frame_index: i,
      frame_number: fn != null ? fn : (begin ? frameNo(begin.nm) : null),
      draw_start_ms: r3((d.ts - firstTs) / 1e6),
      interval_ms: intervalMs == null ? null : r3(intervalMs),
      jank: intervalMs == null ? null : intervalMs > budgetMs,
      jank_90hz: intervalMs == null ? null : intervalMs > BUDGET_90,
      jank_60hz: intervalMs == null ? null : intervalMs > BUDGET_60,
      build_ms: begin ? r3(begin.dur / 1e6) : null,
      render_ms: render ? r3(render.dur / 1e6) : null,
      raster_ms: r3(d.dur / 1e6),
      flush_ms: r3(flushMs),
      encode_ms: r3(encodeMs),
      submit_ms: r3(submitMs),
      draw_to_surfaces_ms: r3(dtsMs),
      submit_view_ms: submitViewMs > 0 ? r3(submitViewMs) : null,
    };
  });
  const intervals = perFrame.slice(1).map((f) => f.interval_ms).filter((v) => v != null);
  const builds = perFrame.map((f) => f.build_ms).filter((v) => v != null);
  const rasters = perFrame.map((f) => f.raster_ms).filter((v) => v != null);
  const flushes = perFrame.map((f) => f.flush_ms).filter((v) => v != null);
  const encodes = perFrame.map((f) => f.encode_ms).filter((v) => v != null);
  const submits = perFrame.map((f) => f.submit_ms).filter((v) => v != null);
  const dtsArr = perFrame.map((f) => f.draw_to_surfaces_ms).filter((v) => v != null);
  const submitViews = perFrame.map((f) => f.submit_view_ms).filter((v) => v != null);
  const meanInt = intervals.length ? intervals.reduce((a, b) => a + b, 0) / intervals.length : null;
  const varInt = intervals.length > 1 ? intervals.reduce((a, b) => a + (b - meanInt) ** 2, 0) / (intervals.length - 1) : null;
  const intervalStats = stats(intervals);
  const buildStats = stats(builds);
  const rasterStats = stats(rasters);
  const jankFrames = intervals.filter((x) => x > budgetMs).length;
  const dropped = {
    begin_frame_n: begins.length,
    draw_n: draws.length,
    pipeline_full_n: pipelineFulls.length,
    begin_minus_draw: begins.length - draws.length,
    dropped_pct: begins.length ? r2((pipelineFulls.length / begins.length) * 100) : null,
  };
  return {
    schema: 'hypium-baseline/frame-metrics/v1',
    label: label || path.basename(dbPath),
    source: { db_path: dbPath, db_sha256: sha256File(dbPath), threads: threads.map((t) => ({ id: t.id, tid: t.tid, name: t.name })) },
    budget: { hz: budgetHz, budget_ms: r2(budgetMs), budget_ms_90hz: r2(BUDGET_90), budget_ms_60hz: r2(BUDGET_60) },
    frames: draws.length,
    frame_gen_n: rasters.length,
    duration_s: draws.length ? r2((draws[draws.length - 1].ts - draws[0].ts) / 1e9) : 0,
    frame_interval: {
      intervals: intervals.map((x) => r2(x)),
      p50_ms: intervalStats.p50_ms,
      p90_ms: intervalStats.p90_ms,
      p99_ms: intervalStats.p99_ms,
      max_ms: intervalStats.max_ms,
      mean_ms: intervalStats.mean_ms,
      sd_ms: varInt == null ? null : r2(Math.sqrt(varInt)),
      avg_fps: meanInt ? r2(1000 / meanInt) : null,
      over_budget_pct_90hz: r2((intervals.filter((x) => x > BUDGET_90).length / (intervals.length || 1)) * 100),
      over_budget_pct_60hz: r2((intervals.filter((x) => x > BUDGET_60).length / (intervals.length || 1)) * 100),
      jank_frames_90hz: intervals.filter((x) => x > BUDGET_90).length,
      jank_frames_60hz: intervals.filter((x) => x > BUDGET_60).length,
    },
    jank: {
      budget_hz: budgetHz,
      budget_ms: r2(budgetMs),
      jank_frames: jankFrames,
      jank_pct: intervals.length ? r2((jankFrames / intervals.length) * 100) : null,
      worst_interval_ms: intervalStats.max_ms,
    },
    build: {
      thread: 'UI thread flutter::Animator::BeginFrame (build/layout/paint)',
      build_n: builds.length,
      build_pair_missing: draws.length - builds.length,
      ...buildStats,
      over_budget_pct_90hz: buildStats.over_budget_pct,
      over_budget_pct_60hz: r2((builds.filter((x) => x > BUDGET_60).length / (builds.length || 1)) * 100),
    },
    raster: {
      thread: 'raster thread flutter::GPURasterizer::Draw (frame generation)',
      ...rasterStats,
      over_budget_pct_90hz: rasterStats.over_budget_pct,
      over_budget_pct_60hz: r2((rasters.filter((x) => x > BUDGET_60).length / (rasters.length || 1)) * 100),
      flush_p50_ms: r2(percentile(flushes, 0.5)),
      flush_sum_ms: r2(flushes.reduce((a, b) => a + b, 0)),
      flush_pct_of_raster: rasters.length ? r2((flushes.reduce((a, b) => a + b, 0) / rasters.reduce((a, b) => a + b, 0)) * 100) : null,
      encode_p50_ms: r2(percentile(encodes, 0.5)),
      submit_p50_ms: r2(percentile(submits, 0.5)),
      draw_to_surfaces_p50_ms: r2(percentile(dtsArr, 0.5)),
      submit_view_p50_ms: r2(percentile(submitViews, 0.5)),
      submit_view_count: submitViews.length,
    },
    frame_gen: {
      p50_ms: rasterStats.p50_ms,
      p90_ms: rasterStats.p90_ms,
      p99_ms: rasterStats.p99_ms,
      max_ms: rasterStats.max_ms,
    },
    dropped,
    per_frame: perFrame,
  };
}

function processFile(dbPath) {
  const res = analyze(dbPath);
  const base = dbPath.replace(/\.sys\.db$/i, '').replace(/\.db$/i, '');
  const outJson = outArg || (base + '.frames.json');
  const outJsonl = jsonlArg || outJson.replace(/\.frames\.json$/i, '.frames.jsonl');
  fs.writeFileSync(outJson, JSON.stringify(res, null, 2) + '\n');
  fs.writeFileSync(outJsonl, res.per_frame.map((r) => JSON.stringify(r)).join('\n') + (res.per_frame.length ? '\n' : ''));
  console.log(JSON.stringify({
    db: dbPath, out: outJson, jsonl: outJsonl, frames: res.frames, frame_gen_n: res.frame_gen_n,
    duration_s: res.duration_s,
    interval_p50_ms: res.frame_interval.p50_ms, interval_p90_ms: res.frame_interval.p90_ms, interval_p99_ms: res.frame_interval.p99_ms,
    interval_max_ms: res.frame_interval.max_ms, avg_fps: res.frame_interval.avg_fps,
    over_budget_pct_90hz: res.frame_interval.over_budget_pct_90hz, jank_frames_90hz: res.frame_interval.jank_frames_90hz,
    build_p50_ms: res.build.p50_ms, build_p90_ms: res.build.p90_ms, build_p99_ms: res.build.p99_ms, build_max_ms: res.build.max_ms,
    raster_p50_ms: res.raster.p50_ms, raster_p90_ms: res.raster.p90_ms, raster_p99_ms: res.raster.p99_ms, raster_max_ms: res.raster.max_ms,
    flush_p50_ms: res.raster.flush_p50_ms, submit_p50_ms: res.raster.submit_p50_ms,
    pipeline_full_n: res.dropped.pipeline_full_n, begin_frame_n: res.dropped.begin_frame_n,
  }));
}

const inputs = [];
for (const p of positional) {
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    for (const f of fs.readdirSync(p).filter((f) => f.endsWith('.sys.db')).sort()) inputs.push(path.join(p, f));
  } else inputs.push(p);
}
if (inputs.length > 1 && outArg) { console.error('--out 仅用于单文件输入'); process.exit(2); }
for (const f of inputs) processFile(f);

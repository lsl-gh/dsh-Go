# DSH Go Hypium 基线测量（nova 14 Ultra）

用 Hypium MCP 对 DSH Go（鸿蒙）逐页面/逐控件采集交互逐帧指标，形成流畅度基线，供后续优化对比。口径日期 2026-12-30（补测 B r6）；设备 nova 14 Ultra。

## 覆盖概况

可测 444 行 = **已测 328 / 失败 2 / 不可用 114 / 未测 0**（已测覆盖率 73.9%，已测+失败 74.3%）；page-inventory 448 行，其中 4 行第三方插件页面按范围边界排除（features/plugin-panel/01、plugin-canvas/01、plugins/20、plugins/21）。

| 分组 | page-inventory | 排除 | 可测 | 已测 | 失败 | 不可用 | 未测 | 覆盖率（已测/可测） |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| shell | 68 | 0 | 68 | 46 | 0 | 22 | 0 | 67.6% |
| session | 78 | 0 | 78 | 65 | 2 | 11 | 0 | 83.3% |
| settings | 131 | 0 | 131 | 86 | 0 | 45 | 0 | 65.6% |
| features | 83 | 4 | 79 | 58 | 0 | 21 | 0 | 73.4% |
| other | 88 | 0 | 88 | 73 | 0 | 15 | 0 | 83.0% |
| **合计** | **448** | **4** | **444** | **328** | **2** | **114** | **0** | **73.9%** |

## 目录

| 路径 | 说明 |
|---|---|
| `protocol.md` | 测试方法（测量协议）：环境、采集流程、指标口径、checklist 模板、逐帧脚本用法 |
| `tools/frame-metrics.mjs` | 逐帧指标提取脚本：从 Hypium 产出的 `.sys.db` 提取 per-frame 指标（build / raster / interval / jank 等） |
| `baseline-report.md` | 总报告：逐条归属清单、读数与完整性、视频场景、与旧基线对比、已知未解决项 |
| `summary-report.md` | 汇总报告：覆盖与状态、读数、复核与验证、产物清单 |
| `shell-report.md` / `session-report.md` / `settings-report.md` / `features-report.md` | 分组报告（other 分组并入 features，证据以 `other-*` 前缀命名） |
| `plan-report.md` | 测量计划 |
| `page-inventory.md` | 页面/控件清单（448 行） |
| `unmeasured-interfaces.md` | 不可测 / 未测界面清单（114 不可用 + 2 失败，供后续 Flutter 测试工具补测） |
| `raw/README.md` | raw 目录说明与证据索引 |
| `raw/checklist-template.csv` | checklist 模板（18 列） |
| `raw/<group>/checklist-<group>.csv` / `.md` | 逐条结果与备注（features 分组同时含 other 88 行） |
| `data/frames-layouts-logs.tar.xz` | 逐帧 / 布局 / 日志数据压缩包（解压后约 330 MB） |

## 数据包

`data/frames-layouts-logs.tar.xz` 包含 4 个分组的 `frames/`（1328 json + 1322 jsonl，逐帧指标）、`layouts/`（1336 份 JSON-lines 布局）、`logs/`（39 份日志）。解压后还原到 `raw/` 下对应路径：

```bash
cd reports/hypium-baseline
tar -xJf data/frames-layouts-logs.tar.xz -C raw/
```

解压后 `raw/<group>/frames/<编号>.frames.json/.jsonl` 等路径与 checklist 的 `frames_file` 列一致（如 `raw/shell/frames/shell-drawer-01.frames.json`）。

## 未包含（本地保留，不入库）

- 截图 `raw/<group>/screenshots/*.jpg`（约 132 MB）：按本次要求不附截图。
- 原始 trace `raw/<group>/hypium-collect/*.sys|*.sys.db`（约 35 GB）：测量完成后已清理，本地压缩归档（不入库）；逐帧结果见 `frames/`。

## 读数要点

- 328 条已测读数：build p50 中位 0.65 ms、raster p50 中位 9.27 ms、interval p50 中位 11.18 ms、jank 中位 54.18%；瓶颈在 raster 线程（中位已接近 90 Hz 11.11 ms 预算）。
- 最差 raster_p50：settings/appearance/02 32.03 ms、session/detail/10 27.86 ms、shell/drawer/15 25.14 ms、other/workshop/07 24.64 ms、features/hive/04 19.11 ms。
- 未测 0；失败 2（session/chat/45 顶栏定时钟、session/chat/46 自动化任务详情 sheet）；不可用 114 详见 `unmeasured-interfaces.md` 与 `baseline-report.md` §5。

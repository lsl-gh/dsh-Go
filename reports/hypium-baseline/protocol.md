# DSH Go Hypium MCP 测量协议（基线版）

- 适用：nova 14 Ultra（MRT-AL10，hdc 192.168.1.130:5555，1272×2860，90Hz），当前构建 fix4（HAP sha256 5be22725…，updateTime 2026-12-26 18:12:44.115 +08）。设备唯一，同一时间只允许一个测量节点操作；只通过 Hypium MCP 工具操作设备（不用 hdc 直接点击/滑动）。
- 唯一清单：reports/hypium-baseline/page-inventory.md（编号 <group>/<subgroup>/<序号>）。测量节点按清单逐条覆盖，不得漏测。
- **范围排除（强制，用户 2026-12-27 更新）**：只测 DSH Go 原生应用界面与 DSH Go 内置/官方插件页面；**第三方插件页面不在优化范围内，不测**：用户/市场额外安装的第三方插件面板、离线插件画布、插件提供的设置页内容、聊天插件 sheet 中的第三方项、composer capsule「来自「{plugin}」」、快捷入口「来自「{plugin}」」、对话详情插件 tab 中第三方插件面板、NativeCanvasPage 等一律排除，不建 checklist 行、不采集逐帧、不写入统计；清单中 features/plugin-panel/01、features/plugin-canvas/01、features/plugins/20 已标注「排除（第三方插件页面，不测）」。内置/官方插件与宿主自带容器（插件管理、插件市场、插件清单、连接器与 MCP、官方连接器登录、BundleSheet、官方插件设置/面板）照测；混合页面只测内置部分并在备注注明「第三方插件内容排除」。**官方内嵌 WebView 页面（非原生内容）**：第三方动态插件页面排除不测；DSH Go 官方内嵌网页（features/catalog/24 web、settings/remote/17 RemoteWebPage、shell/mode/02 切换到网页界面、settings/page/31 本机引擎「网页版」按钮、session/chat/57 DshAppPage 小应用全屏）保留在清单中并标注「内嵌 WebView（非原生内容）」，只测量其原生壳层入口/打开关闭动画帧指标，不测网页内部渲染。
- 不修改：生产代码/测试/夹具/系统设置/App 设置（仅允许为测量做必要导航、可恢复的开关切换、模型切换并记录恢复）。

## 1. 标准测量流程（每条目）

1. **记录初始状态**：`tools["mcp__hypium-mcp__get_current_app"]({})` + `screenshot`（显式 save_path，.jpg）+ `layout`（显式 save_path，.json）。确认在聊天页、drawer 关闭、主机 CachyOS@lsl（SSH · 已连接）。若初始不是原聊天页，先按 protocol §7 恢复。
2. **导航（在采集窗口内）**：先 `start_data_collect({})`（Hypium 数据采集，Trace + 稳定性），再按 page-inventory 入口路径点击（坐标 0~1000 归一化，左上 (0,0)）；点击前先 `layout` 读控件 bounds/center，文本优先于坐标；每步点击后 `wait({duration: 1})`（整数秒）。**页面进入/转场动作本身必须在采集窗口内**（否则没有逐帧数据）。
3. **稳定等待**：页面转场/动画/数据加载后等待 1~2 秒；列表加载慢时再 `layout` 确认目标元素出现，不要盲点。
4. **取证**：`screenshot({save_path})` + `layout({save_path})` 各至少 1 份；滚动/展开后再补关键状态截图。layout 是 JSON-lines（每行一个元素对象），不是严格 JSON。
5. **操作/滚动/点击 + 逐帧采集**：按清单逐控件操作（click/swipe/long_click/double_click/drag）；滚动用 swipe（列表内上下滑，如 (500,850)→(500,300)）；每控件至少 1 次操作记录（动作、坐标、前后页面），**每个按钮/控件动画与每个页面进入/转场/滚动动画都必须在 Hypium 采集窗口内产生 trace**（动作前已 start_data_collect，动作后 stop_data_collect → generate_report）。
6. **逐帧计算与落盘（强制）**：每个动作 trace 由 `generate_report` 产出 `output/<action_id>/<id>.sys.db` 后，立即运行 §8 的 `frame-metrics.mjs` 生成 `raw/<group>/frames/<编号去斜杠>.frames.json` + `.frames.jsonl`（页面/按钮行均须有；同一行多次动作时取主动作或全部合并记录并在 checklist 注明 action_id）。checklist 必须填写 action_id、frame_trace、frames/build/raster/interval/jank、frames_file 字段（§6 模板列，与 raw/checklist-template.csv 完全一致）。
7. **记录结果**：把 动作→结果→截图/layout 文件名→帧指标（frames、build/raster p50/p90/p99/max、interval p50/p90/p99/max、jank_pct、action_id、frames 文件）写入覆盖清单（§6 模板）；异常（无响应/文案不符/崩溃/不可用）记录原文与截图；确实无动画/禁用/无响应时记 frames=0 及原因与证据。
8. **返回**：`go_back({times:1})` 或页面返回按钮/点标题关闭；确认回到上一页；必要时 `go_back` 收键盘；不要用 go_home/stop_app 除非恢复需要。返回/关闭动作也在采集窗口内（页面退出动画同样有逐帧数据）。
9. **停止采集与报告**：全部动作完成后 `stop_data_collect({})` → `generate_report({stability_enable:true, swipe_jank_enable:false, video_jank_enable:false, image_flash_enable:false})`；检查 stability.json 7 项、detect_result.json 与每个 .sys.db 的 frames 结果；复制产物到 raw/。
10. **恢复**：每条测完恢复页面默认态（drawer 关闭、sheet 关闭、键盘收起、开关复原）；整节点结束恢复到初始聊天页 + drawer 关闭 + 模型/思考原值（§5/§7）。
11. **耗 token 条目**：任何会发送消息/触发模型调用的按钮（清单「耗token=是/条件」）在点击前先按 §5 确认模型为 magpie →「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度「极少」；未确认不得点击；无法确认则记为未测/不可用并回报。

## 2. Hypium MCP 工具口径（本机实测，注册共 35 个）

- 工具命名：`mcp__hypium-mcp__*`，PTC 中带连字符用括号访问：`tools["mcp__hypium-mcp__screenshot"]({save_path})`。坐标为 0~1000 归一化，左上 (0,0)，右下 (1000,1000)。
- 本机实际注册的 35 个工具（完整清单，与 capabilities 查询一致；不再列出未注册工具）：
  - 观察/控制类（不产生 trace）：`get_current_app`、`screenshot`（仅 .jpg，必须显式 save_path）、`layout`（JSON-lines，必须显式 save_path）、`get_toast`、`wait`、`start_data_collect`、`stop_data_collect`、`generate_report`。
  - 动作/输入/系统类（在 start_data_collect~stop_data_collect 区间内执行时生成 `<id>.sys`/`<id>.sys.db`；实测 click/swipe/go_back 均生成 trace，其余以 output 目录是否出现 `<id>.sys` 为准）：`click`、`double_click`、`long_click`、`drag`、`swipe`、`pinch_in`、`pinch_out`、`rotate_gesture`、`rotate_screen`、`go_back`、`go_home`、`press_key`、`input_text`、`clear_text`、`start_app`、`stop_app`、`start_app_by_deep_link`、`stop_all_app`、`clear_app_data`、`enter_recent_task`、`clear_recent_task`、`unlock_screen`、`screen_on`、`screen_off`、`open_control_center`、`open_notification_center`、`start_listen_toast`。
- 计数：观察/控制类 8 + 动作/输入/系统类 27 = 35；本节点实测用到的：get_current_app/screenshot/layout/click/swipe/wait/go_back/start_data_collect/stop_data_collect/generate_report。
- 截图/布局一律显式 save_path，避免污染共享目录；截图后缀只用 .jpg（MCP 只产出 JPEG）。
- 一次 `click`/`swipe` 等动作若不在 start_data_collect~stop_data_collect 区间内，只会生成 `output/<id>/context.json`（无 trace）；在区间内才会生成 `<id>.sys` 与预处理 `<id>.sys.db`。

## 3. Hypium 数据采集流程与产物结构（实测）

命令序列（PTC）：
```ts
await tools["mcp__hypium-mcp__start_data_collect"]({});
// 每条目按清单逐页/逐按钮动作（动作后恢复原状）；页面进入/转场、按钮动画、返回/关闭都要在采集窗口内：
await tools["mcp__hypium-mcp__click"]({ pos: [500, 926] });  // 例：聚焦输入框（页面交互）
await tools["mcp__hypium-mcp__wait"]({ duration: 1 });
await tools["mcp__hypium-mcp__click"]({ pos: [472, 566] });  // 例：点模型胶囊打开 sheet（按钮动画）
await tools["mcp__hypium-mcp__wait"]({ duration: 1 });
await tools["mcp__hypium-mcp__stop_data_collect"]({});
await tools["mcp__hypium-mcp__generate_report"]({ stability_enable: true, swipe_jank_enable: false, video_jank_enable: false, image_flash_enable: false });
// 对每个新动作目录计算逐帧指标（强制，见 §8）：
// node reports/hypium-baseline/tools/frame-metrics.mjs /home/lsl/.local/share/hypium-mcp/output/<action_id>/<action_id>.sys.db --out reports/hypium-baseline/raw/<group>/frames/<编号去斜杠>.frames.json
```

输出目录：`/home/lsl/.local/share/hypium-mcp/output`（hub 环境 HYPIUM_MCP_COLLECT_ENABLE=True、HYPIUM_MCP_VIDEO_ENABLE=False）。

产物结构（实测 2026-12-27 17:45 与 18:15~18:19 两次）：
- `output/<action_id>/context.json`：`{"func_name":"click","id":"37","db_path":".../37/37.sys.db","start_time":0}`。
- `output/<action_id>/<id>.sys`：hitrace 原始 trace（采集区间内的动作才有）；`<id>.sys.db`（SQLite，trace_streamer 预处理产物，含 `callstack`/`thread` 表，可提取 flutter 逐帧事件）；`<id>.sys.db.ohos.ts`（90 字节状态文本）。
- `output/stability.json`：数组 7 项（ADDR_SANITIZER、JS_ERROR、CPP_CRASH、FD_LEAK、APP_FREEZE、MEMORY_LEAK、THREAD_LEAK），每项 `{"<NAME>":0,"LOGs":[]}`。
- `output/detect_result.json`：每个动作目录一条 `{"detect_folder":".../<id>","detect_result":{}}`，末尾 `{"detect_folder":".../output","detect_result":{"stability":{...7 项全 0}}}`；该次实测共 39 条（38 个动作目录 + 根目录）。
- `output/hypium_mcp_<YYYYMMDD_HHMMSS>.log` 与 `output/task_log.log`：MCP 调用、collector、detector、uidriver 日志。
- 视频类检测器不可用：pip 包缺 `perfmonitor.so`（日志 `[MCPPlugins] No perfmonitor processes found`），`swipe_jank`/`video_jank`/`image_flash` 不可用；`generate_report` 仅开 `stability_enable:true`，其余三项 false；动作目录 `detect_result` 为 `{}`。
- `generate_report` 行为（实测日志）：启动稳定性检测→保存 stability.json→对每个 `.sys` 调 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 预处理（告警 `Open config file failed! ... config/config.json exists.` 不致命）→输出 detect_result.json。

实测读数（17:45 链路验证）：
- `start_data_collect` 17:45:16（初始化 2 个采集器：稳定性 + Trace；pid 刷新 2787；17:45:22 点击后「Trace 操作采集开始」，每次动作前 `hitrace --trace_finish_nodump`，动作后 `hitrace --trace_begin --record ability ace app ark binder freq graphic memreclaim mmc multimodalinput rpc sched sync window workq zaudio zcamera zimage zmedia`，再 `trace_finish --record` 并 pull 到 `<id>.sys`）。
- 动作 37：click (72,92) 17:45:22 → `37.sys` 14,971,630 bytes；动作 38：click (900,500) 17:45:28 → `38.sys` 21,882,061 bytes；`stop_data_collect` 17:45:39（hisysevent RELIABILITY 查询）。
- `generate_report` 17:45:45：`stability.json` 7 项全 0、`LOGs` 空；日志「稳定性检测结果: 应用无稳定性问题」；`detect_result.json` 39 条。
- 采集样例已复制到 `reports/hypium-baseline/raw/shell/hypium-collect/`（context-37/38.json、stability.json、detect_result.json、trace-sizes.txt）与 `raw/shell/logs/`（日志摘录）；`output/37`、`output/38` 现为后续采集动作目录，原始 `.sys/.db` 大文件不随仓库交付，shell 分组基线归档在 `/home/lsl/.local/share/hypium-mcp/output/archive-s02|archive-s03|archive-s04|archive-s05|archive-s07|archive-s08|archive-s09` 与 `raw/shell/hypium-collect/archive-shell-a1/`、`archive-s07-20261230-1803/`、`archive-s08-20261230-1829/`、`archive-s09-20261230-1842/`（r2 批次；路径与大小见各 `raw/shell/hypium-collect/<batch>/trace-sizes.txt`）。

实测读数（18:15:19~18:19:14 fix1 逐帧链路验证，实际点击思考深度低档并切回极少，全程未发送消息、模型/思考最终恢复原值）：
- 采集会话：`start_data_collect` 18:15:19 → 22 个动作（4 click 聚焦输入框、5 click 模型胶囊、6~13 8 次 swipe 模型列表到底、14 click 思考深度「低」、15 click 胶囊重开、16~23 8 次 swipe 到底、24 click「极少」恢复、25 go_back 收键盘）→ `stop_data_collect` 18:19:14 → `generate_report` 18:19:23。
- 产物：动作 4~25 各生成 `<id>.sys`（15.98~27.15 MB）+ `<id>.sys.db`；`stability.json` 7 项全 0、`LOGs` 空；`detect_result.json` 39 条；日志 `hypium_mcp_20261227_181209.log`（57,541 bytes）。
- 逐帧复算（`frame-metrics.mjs`，输出 `raw/shell/frames/fix1-<id>.frames.json/.jsonl` 与 `fix1-summary.json`）：动作 4 frames=218、build p50=0.99ms、raster p50=13.67ms、interval p50=13.74ms、jank(90Hz)=99.54%；动作 5 frames=265、build p50=0.59ms、raster p50=10.89ms、interval p50=11.21ms、jank=56.06%；动作 14（切低档）frames=200、build p50=1.03ms、raster p50=13.75ms、interval p50=13.97ms、jank=96.98%；动作 24（切回极少）frames=206、build p50=1.09ms、raster p50=13.75ms、interval p50=13.91ms、jank=98.05%；动作 25（收键盘）frames=211、build p50=0.43ms、raster p50=14.27ms、interval p50=14.47ms、jank=100%。所有 22 个动作 frames=200~355、frame_gen_n=frames、interval 全量不剔除、begin_frame_n - pipeline_full_n 与 frames 差 ≤1（trace 边界帧；如 4：274-56=218、5：280-15=265、14：267-67=200、24：269-63=206 精确相等，动作 6 为 376-27=349 vs frames=350 差 1，须在 checklist 备注）。
- 既有 37/38 采集样本复算：37 frames=145（begin_frame_n=276、pipeline_full_n=131、276-131=145）、build p50=1.07ms、raster p50=21.41ms、interval p50=21.49ms、jank=100%；38 frames=230（begin 286、pipeline_full 56、286-56=230）、build p50=0.70ms、raster p50=13.42ms、interval p50=13.47ms、jank=100%；输出 `raw/shell/frames/37.frames.json/.jsonl`、`38.frames.json/.jsonl`。

## 4. 输出目录与命名

- 根：`reports/hypium-baseline/raw/<group>/`，group ∈ {shell, session, settings, features}（other 条目实际并入 features：`raw/features/checklist-features.csv` 含 features 79 行 + other 88 行，证据以 `other-*` 前缀命名，无独立 `raw/other/` 目录）。
- 每组固定五个子目录：`screenshots/`（.jpg）、`layouts/`（.json）、`frames/`（逐帧 .frames.json + .frames.jsonl，强制）、`hypium-collect/`（采集产物副本）、`logs/`（日志摘录）。
- 命名（统一规则，模板/样例与本节一致）：
  - 清单条目证据（screenshot/layout）：`<编号去斜杠>.jpg` / `<编号去斜杠>.json`，例如 `shell-drawer-01.jpg`、`settings-page-02.json`（可选加短名后缀 `<编号去斜杠>-<短名>.jpg`，模板一律用无短名形式）。
  - 流程/节点级证据（模型切换、采集链路、设备恢复等，不对应单条清单行）：`<两位序号>-<短名>.jpg|.json`，例如 `01-chat-initial.jpg`、`10-model-capsule-initial.jpg`、`14-effort-low-capsule.jpg`、`16-final-state.jpg`；这类文件不作为 checklist 条目证据引用。
  - 逐帧数据：`frames/<编号去斜杠>.frames.json` + `frames/<编号去斜杠>.frames.jsonl`（每行一条 checklist 行一个）；流程级验证用 `frames/<label>.frames.json`（如 `fix1-14.frames.json`）；汇总 `frames/<label>-summary.json`。
  - 采集副本：`hypium-collect/<label>/{context-<id>.json,stability.json,detect_result.json,trace-sizes.txt}`；日志：`logs/<label>.log`（本次样例 `hypium-collect/fix1-20261227-181519/`、`logs/fix1-20261227-181519.log`）。
- 大文件（.sys > 10 MB）一般不复制进仓库（补测 B 的 r5/r5b/r5c 归档例外，raw 内随附 .sys 原文件）；`.sys.db` 归档到 `raw/<group>/hypium-collect/archive-<label>/[<batch>/]<id>/<id>.sys.db` 或 `/home/lsl/.local/share/hypium-mcp/output/archive-<label>/`；各批 `trace-sizes.txt` 记录字节数与 sha256；复核时按 frames JSON 的 `source.db_path` 从归档库取，`output/<id>/` 会被后续批次覆盖。现行归档分布：session 在 `raw/session/hypium-collect/archive-session-{a1,b1,c1,d1,fix1}/`；shell 在 `raw/shell/hypium-collect/archive-shell-a1/` 与 `archive-s07|s08|s09-*`（r2），以及 `output/archive-s02..s05|s07..s09`；settings 补测 B 批次（s06/s10/r5/r5b/r5c）在 `raw/settings/hypium-collect/archive-*`，旧批次在 `output/archive-settings-s02-s03-fix1`、`archive-settings-fix2`、`archive-settings-fix3`；features/other 补测批次（s11~s13、other-r4-s01~s07、r5c-buttons）在 `raw/features/hypium-collect/archive-*`，旧批次在 `output/archive-features-s01`、`archive-other-s01..s04`、`archive-other-fix1`。补测 B 的 r5/r5b/r5c 未调用 generate_report，新 `.sys` 直接 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 转换后归档。

## 5. 模型切换路径（实测，2026-12-27 17:39~17:45）

目标：magpie →「V4.1 Flash 1017 · 商汤小浣熊」，思考强度最低档。全程只切换、不发送任何消息。

**初始读数**：当前聊天页点击输入框 (500,926) 聚焦 → 底部出现模型胶囊（按钮 (472,566)，语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」）。即该会话初始已是目标模型 + 最低档（极少）。证据：`raw/shell/screenshots/10-model-capsule-initial.jpg`、`raw/shell/layouts/model-capsule-initial.json`（胶囊语义原文）；`raw/shell/screenshots/02-model-focus.jpg`、`raw/shell/layouts/model-focus.json` 实为「切换主机」sheet 证据，不作为胶囊语义依据。

**操作路径（设备实测坐标，仅当次滚动位置有效）**：
1. 聊天页点输入框 (500,926) → 聚焦（不发送）；模型胶囊出现在输入行左侧 (472,566)。
2. 点模型胶囊 (472,566) → 打开「选择模型」sheet（`03-model-sheet.jpg`）。
3. 渠道条横向滑动：`swipe {start:[900,210], end:[100,210]}`（再 `swipe {start:[900,210], end:[300,210]}`）露出「Magpie」「Magpie · Anthropic」→ 点「Magpie」(470,210)。渠道条还有 DeepSeek Account、华为 CodeGenie、⚡ WorkBuddy 免费、¥ WorkBuddy 积分。
4. 模型列表向下滑（`swipe {start:[500,850], end:[500,300]}` × 约 4 次；Magpie 渠道模型很多）→ 找到卡片「V4.1 Flash 1017 · 商汤小浣熊」（已勾选；相邻有 SenseNova 6.9/6.8 Flash、V4.1 Flash 1214 · 商汤小浣熊 等）→ 点卡片 (500,369 附近，以 layout 为准) 立即生效（弹层不自动关闭）。
5. 列表滑到底 →「思考深度」分段：极少、低、中、高、最高（无「不思考/off」档，极少=最低档，默认已选；分段坐标 极少 (143,843)、低 (321,843)、中 (499,843)、高 (677,843)、最高 (855,843)）；下方「管理模型」(499,911)。证据：`04-model-sheet-efforts.jpg`、`raw/shell/layouts/model-sheet-bottom2.json`。
6. 点顶部「关闭」(500,88) 关闭弹层 → 回读胶囊语义确认模型与思考深度。

**切换与恢复实测**：
- 17:43 点「V4.1 Flash 1214 · 商汤小浣熊」卡 (500,377) → 勾选变到 1214（弹层保持，`raw/shell/screenshots/05-model-switched-1214.jpg`、`raw/shell/layouts/model-switched-1214.json` 为模型列表 sheet 证据）→ 关闭 (500,88) → 胶囊语义「模型：V4.1 Flash 1214 · 商汤小浣熊，思考深度极少」（证据 `raw/shell/screenshots/11-model-capsule-1214.jpg`、`raw/shell/layouts/model-capsule-1214.json`）。
- 17:44 重开胶囊 → 在 Magpie 渠道列表滑到「V4.1 Flash 1017 · 商汤小浣熊」(500,763) 点击 → 勾选恢复（`restore-tapped.jpg`）→ 关闭 (500,88) → 胶囊语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（证据 `raw/shell/screenshots/12-model-capsule-restored.jpg`、`raw/shell/layouts/model-capsule-restored.json`；`06-model-restored.jpg` 同屏显示胶囊）。
- 17:45 `go_back` 收起键盘 → 回到初始布局（`restored-chat.json`，输入框 (500,926)、标题胶囊 (428,93)；`08-chat-restored.jpg` 为键盘收起聊天页，胶囊不在该屏，模型恢复语义以 `12-model-capsule-restored.jpg/json` 为准）。全程未发送消息，恢复原值完成。
- **思考深度档位点击切换/恢复实测（2026-12-27 18:16~18:19，fix1，m9）**：输入框聚焦 (500,926) → 胶囊 (472,566) 打开「选择模型」sheet → 列表下滑到「思考深度」分段（极少 (143,843)、低 (321,843)、中 (499,843)、高 (677,843)、最高 (855,843)，`raw/shell/screenshots/13-effort-sheet.jpg`、`raw/shell/layouts/effort-sheet.json`）→ 点「低」(321,843)，sheet 约 300ms 后自动关闭，胶囊语义变为「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度低」（`raw/shell/screenshots/14-effort-low-capsule.jpg`、`raw/shell/layouts/effort-low-capsule.json`）→ 点胶囊 (454,566) 重开 sheet → 再下滑到底 → 点「极少」(143,843)，sheet 自动关闭，胶囊语义恢复「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（`raw/shell/screenshots/15-effort-restored-capsule.jpg`、`raw/shell/layouts/effort-restored-capsule.json`）→ `go_back` 收键盘（`raw/shell/screenshots/16-final-state.jpg`、`raw/shell/layouts/final-state.json`）。档位切换动作 14/24 的逐帧数据见 §3/§8（frames=200/206）。全程未发送消息，模型/档位恢复为 1017 + 极少。
- 说明：点模型卡立即生效但不关弹层；点思考深度立即生效并在约 300ms 后自动关闭弹层（源码 `ui/chat/model_sheet.dart` `_pickEffort`）。每次切换后必须回读胶囊语义确认，不凭截图猜测。若找不到「V4.1 Flash 1017 · 商汤小浣熊」或思考深度档位，立即停手记录并回报，不要猜。

**测量节点发消息前的强制检查**：聚焦输入框 → 读胶囊语义 → 必须为「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」；否则先按上述路径切换并重新确认；不得用其他模型/档位发送消息。

## 6. 数据完整性要求与覆盖清单模板

完整性要求（验收硬条件）：
- 每个页面/子页：至少 1 张 screenshot（.jpg）+ 1 份 layout（.json），存 raw/<group>/{screenshots,layouts}/。
- **逐帧数据（强制，硬条件）**：每个页面/子页行至少 1 条页面进入/转场/滚动动画 trace，且落盘 raw/<group>/frames/<编号去斜杠>.frames.json + .frames.jsonl，其中 frames ≥ 1、build/raster/frame_interval/jank 字段完整（不得为 null，trace 边界导致个别帧 build 缺失时须在 checklist 注明 build_pair_missing）；每个按钮/可点击控件/开关/行至少 1 次在 Hypium 采集窗口内的操作 trace，并落盘对应 frames.json/.jsonl（frames ≥ 1）；**可达但无动画/禁用/无响应的条目必须在采集窗口内操作并采集 trace（frames=0 或实际帧数），记录依据（截图/layout/源码原文）；平台不可达条目（如 Android 专有页面在鸿蒙不显示/入口不存在）不采集 trace，记 frames=0 与依据（截图/layout/源码原文）；两类都不得只写「未测」。**
- 每个按钮/可点击控件/开关/行：至少 1 次点击/操作记录与结果（动作、坐标、前后状态、结果截图/布局、是否耗 token）。
- 每个条目在 checklist 中有且仅有 1 行，状态四选一：`已测` / `未测` / `失败` / `不可用`；失败/不可用必须写原因（文案原文/截图）。
- **第三方插件条目排除**：不建 checklist 行、不采集、不计数；混合页面在备注写「第三方插件内容排除」，只记录内置部分；清单中标注「排除（第三方插件页面，不测）」的条目不进入覆盖统计。
- 耗 token 控件若未在目标模型+最低档下验证，状态记 `未测`，不得点发送。
- 每个节点结束必须恢复：原聊天页、drawer 关闭、键盘收起、模型/思考恢复原值（若切换过），并在报告记录恢复前后证据。

覆盖清单模板（每节点在 `raw/<group>/checklist-<group>.md` 或 `.csv` 落盘，列如下）：

| 编号 | 页面/控件 | 分组 | 入口步骤 | screenshot | layout | 操作记录（动作+坐标+时间） | action_id | frame_trace | frames | build_p50_ms | raster_p50_ms | interval_p50_ms | jank_pct | frames_file | 结果 | 状态 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| shell/drawer/01 | 抽屉 | shell | 聊天页 ☰ | shell-drawer-01.jpg | shell-drawer-01.json | click(72,92) 12:09:26 | 3 | 采集动作 3（s02 批次，s02-20261228-1209 窗口） | 149 | 1.09 | 21.18 | 21.23 | 100 | raw/shell/frames/shell-drawer-01.frames.json | 抽屉打开（筛选=全部；置顶/今天列表；底部身份栏） | 已测 | 动作 3；另有打开动作 1/14/18/26 与关闭 2；逐帧取动作 3 |
| settings/page/08 | 手机操控 | settings | 设置→能力→手机操控 | — | — | — | — | 不采集（平台不可达：androidOnly） | 0 | — | — | — | — | raw/settings/frames/settings-page-08.frames.json | 鸿蒙不显示该行 | 不可用 | androidOnly；平台不可达不采集 trace，记 frames=0+依据（截图/layout/源码原文） |
| features/catalog/20 | DS Bot | features | 全部功能→社区与分享→DS Bot | — | — | — | — | 待测量节点补（须在采集窗口内产生 trace） | 待采集 | — | — | — | — | raw/features/frames/features-catalog-20.frames.json | 待测量节点补 | 未测 | 需先确认模型；逐帧必采（protocol §8） |

> 模板列与 `raw/checklist-template.csv` 完全一致（18 列：编号、页面/控件、分组、入口步骤、screenshot、layout、操作记录（动作+坐标+时间）、action_id、frame_trace、frames、build_p50_ms、raster_p50_ms、interval_p50_ms、jank_pct、frames_file、结果、状态、备注）。`action_id` 写 Hypium 动作编号（无动作/平台不可达写 `—`）；`frame_trace` 写采集说明（采集动作编号/不采集原因）。上表示例行（含 `features/catalog/20` 的「未测」占位）与 `raw/checklist-template.csv` 一致，仅为列格式示例；实际清单中 `features/catalog/20` 已测（action 388，276 帧，见 `raw/features/checklist-features.csv`），当前未测为 0。

状态定义：已测=已完成操作并取证；未测=尚未开始（需写明计划）；失败=操作后结果不符/报错（附原文与截图）；不可用=平台/连接/权限限制或入口不存在（附依据）。

## 7. 安全、恢复与协作约束

- 设备唯一：同一时间只能有一个节点/任务操作设备；不并行跑 hitrace 采集等冲突任务（Hypium 采集内部用 hitrace，其他节点不得同时采集）。
- 只通过 Hypium MCP 操作设备；不用 hdc 直接点击/滑动/改设置。
- 范围排除：第三方插件页面不测、不采集、不建 checklist 行；只测 DSH Go 原生应用与内置/官方插件页面（见顶部范围边界）。官方内嵌 WebView 页面（features/catalog/24 web、settings/remote/17 RemoteWebPage、shell/mode/02、settings/page/31 网页版按钮、session/chat/57 DshAppPage）保留并标注「内嵌 WebView（非原生内容）」，只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染。
- 不改系统设置、App 视觉/功能配置、生产代码/测试/夹具/采集脚本；可恢复的开关切换（测后立即恢复）和模型切换（记录并恢复）除外。
- 不发送任何测试消息（除测量节点按 spec 需要且已切到目标模型最低档）。
## 8. 逐页/逐按钮动画逐帧采集（强制口径：Hypium .sys.db + frame-metrics.mjs）

说明：Hypium 的 swipe_jank/video_jank/image_flash 因缺 perfmonitor.so 不可用，但每个 Hypium 动作 trace 的 `<id>.sys.db`（trace_streamer SQLite）保留 flutter `callstack` 事件，可直接提取逐帧数据，且与 `start_data_collect` 同一采集窗口、无需额外 hitrace。**本节为强制口径**：每个页面（进入/转场/滚动/返回）与每个按钮/控件动画都必须采集并落盘；四个测量节点与 summary 必须全组一致采用；checklist 不得缺 frames 字段。

**口径定义**（与 reports/perf/baseline.md §2、reports/perf/animation-hotspots.md 一致）：
- **frames（帧数）**：该动作 trace 内 `flutter::GPURasterizer::Draw` B 事件数（每帧一行）；`frame_gen_n` = 有 B→E 的 Draw 数。
- **build（UI 线程 build/layout/paint 帧生成时间）**：`flutter::Animator::BeginFrame` B→E 时长（ms）。优先按 Draw 子树 `Rasterizer::DoDraw frame_number:N` 配对同帧 BeginFrame；边界帧无配对时取最近前置 BeginFrame，仍无则 `build_ms=null` 并计入 `build_pair_missing`（须在 checklist 备注）。
- **raster（raster 线程帧生成时间）**：`flutter::GPURasterizer::Draw` B→E 时长（ms）；raster 阶段：`flush_ms` = Draw 子树内 `GrDirectContext::flushAndSubmit` 合计、`encode_ms`=`SurfaceFrame::Encode`、`submit_ms`=`SurfaceFrame::Submit`、`draw_to_surfaces_ms`=`Rasterizer::DrawToSurfaces`、`submit_view_ms`=`OHOSWindowingViewEmbedder::SubmitFlutterView`（当前 trace 无此事件时为 null）。
- **frame_interval（帧间距）**：相邻 `GPURasterizer::Draw` B 起点时间差（ms，全量相邻间隔，不剔除任何间隔、无阈值）；n = frames − 1。
- **jank**：`interval_ms > 1000/刷新率`（90Hz=11.111ms、60Hz=16.667ms）；输出 `jank_frames`、`jank_pct`、`over_budget_pct_90hz/60hz`、`worst_interval_ms`。
- **dropped**：`begin_frame_n`（BeginFrame 数）、`draw_n`（Draw 数）、`pipeline_full_n`（`flutter::PipelineFull` 数）、`begin_minus_draw`、`dropped_pct`；一致性校验 `begin_frame_n − pipeline_full_n` 与 `draw_n` 的差（正常 0，trace 边界可差 ±1 帧，须记录）。

**落盘结构**（每行一个 checklist 行一个，强制）：
- `raw/<group>/frames/<编号去斜杠>.frames.json`：`schema`、`label`、`source{db_path,db_sha256,threads}`、`budget{hz,budget_ms,budget_ms_90hz,budget_ms_60hz}`、`frames`、`frame_gen_n`、`duration_s`、`frame_interval{intervals,p50_ms,p90_ms,p99_ms,max_ms,mean_ms,sd_ms,avg_fps,over_budget_pct_90hz,over_budget_pct_60hz,jank_frames_90hz,jank_frames_60hz}`、`jank{budget_hz,budget_ms,jank_frames,jank_pct,worst_interval_ms}`、`build{thread,build_n,build_pair_missing,count,p50_ms,p90_ms,p99_ms,max_ms,mean_ms,over_budget_pct,jank_frames,over_budget_pct_90hz,over_budget_pct_60hz}`、`raster{thread,count,p50_ms,p90_ms,p99_ms,max_ms,mean_ms,over_budget_pct,jank_frames,over_budget_pct_90hz,over_budget_pct_60hz,flush_p50_ms,flush_sum_ms,flush_pct_of_raster,encode_p50_ms,submit_p50_ms,draw_to_surfaces_p50_ms,submit_view_p50_ms,submit_view_count}`、`frame_gen{p50_ms,p90_ms,p99_ms,max_ms}`、`dropped{...}`、`per_frame[{frame_index,frame_number,draw_start_ms,interval_ms,jank,jank_90hz,jank_60hz,build_ms,render_ms,raster_ms,flush_ms,encode_ms,submit_ms,draw_to_surfaces_ms,submit_view_ms}]`。
- `raw/<group>/frames/<编号去斜杠>.frames.jsonl`：每行一条 `per_frame` 记录（逐帧原始数组）。
- `raw/<group>/frames/<label>-summary.json`：节点级汇总，结构 `{generated_at, note, rows[]}`（实测样例 `raw/shell/frames/fix1-summary.json`；shell 分组节点汇总 `raw/shell/frames/shell-summary.json`）；每行字段为 `label`、`action_id`、`frames`、`frame_gen_n`、`duration_s`、`build_p50_ms`、`raster_p50_ms`、`flush_p50_ms`、`interval_p50_ms`、`interval_max_ms`、`jank_pct`、`avg_fps`、`begin_frame_n`、`pipeline_full_n`、`build_pair_missing`、`files{json,jsonl}`（完整嵌套对象在每行 `.frames.json` 内；.sys 路径与大小记录在 `hypium-collect/<label>/trace-sizes.txt` 与 `context-<id>.json`）。
- 采集副本：`raw/<group>/hypium-collect/<label>/{context-<id>.json,stability.json,detect_result.json,trace-sizes.txt}`；日志 `logs/<label>.log`。

**可复制流程**：
1. 每次开始采集前先记录设备状态并确认没有其他节点占用设备；`tools["mcp__hypium-mcp__start_data_collect"]({})`。
2. 对每个页面行：在采集窗口内执行页面进入/转场/滚动/返回动作（click/swipe/go_back），每次动作前 `layout` 定位、动作后 `wait({duration:1})`；对每个按钮行：在采集窗口内点击该按钮/控件并观察结果/恢复。每个动作都会生成一个 `output/<action_id>/<action_id>.sys` 与 `.sys.db`。
3. `tools["mcp__hypium-mcp__stop_data_collect"]({})` → `tools["mcp__hypium-mcp__generate_report"]({stability_enable:true, swipe_jank_enable:false, video_jank_enable:false, image_flash_enable:false})`（generate_report 会为 output 下所有 `.sys` 预处理 `.sys.db`）。
4. 按日志/context.json 找到本会话新动作目录，对每个动作运行：
```bash
node reports/hypium-baseline/tools/frame-metrics.mjs /home/lsl/.local/share/hypium-mcp/output/<action_id>/<action_id>.sys.db --label <编号去斜杠> --out reports/hypium-baseline/raw/<group>/frames/<编号去斜杠>.frames.json
```
（脚本同时写同名 `.frames.jsonl`；需要 Node ≥ 22 的 `node:sqlite`，本机 Node v26.15.1。批量复算可传目录：`node reports/hypium-baseline/tools/frame-metrics.mjs /home/lsl/.local/share/hypium-mcp/output --label <label>`，输出在各 `.sys.db` 旁。）
5. 校验并写 checklist：可达页面/按钮 `frames ≥ 1`（可达但无动画/禁用/无响应须在采集窗口内采集 trace，记 frames=0 并附依据（截图/layout/源码原文）；平台不可达条目不采集 trace，记 frames=0 并附依据（截图/layout/源码原文），不得只写「未测」）、`per_frame.length == frames`、`frame_interval.intervals == frames − 1`、`|begin_frame_n − pipeline_full_n − frames| ≤ 1`（差 1 时在 checklist 备注边界帧）；把 action_id、frame_trace（采集动作编号/不采集原因）、frames、build_p50_ms、raster_p50_ms、interval_p50_ms、jank_pct、frames_file 写入 checklist 对应列（列定义与 §6 模板及 raw/checklist-template.csv 完全一致）；复制 context/stability/detect_result/trace-sizes 与日志到 raw/。

**实测读数**（2026-12-27 18:15~18:19 fix1 采集 4~25，及 17:45 的 37/38 复算；原始文件见 raw/shell/frames/；shell 分组 68 条完整读数见 reports/hypium-baseline/shell-report.md）：
| action_id | 动作 | frames | frame_gen_n | build p50 (ms) | raster p50 (ms) | interval p50 (ms) | interval max (ms) | jank 90Hz (%) | begin_frame_n | pipeline_full_n |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | click 聚焦输入框 | 218 | 218 | 0.99 | 13.67 | 13.74 | 28.69 | 99.54 | 274 | 56 |
| 5 | click 模型胶囊打开 sheet | 265 | 265 | 0.59 | 10.89 | 11.21 | 69.56 | 56.06 | 280 | 15 |
| 14 | click 思考深度「低」 | 200 | 200 | 1.03 | 13.75 | 13.97 | 58.09 | 96.98 | 267 | 67 |
| 24 | click 思考深度「极少」恢复 | 206 | 206 | 1.09 | 13.75 | 13.91 | 55.5 | 98.05 | 269 | 63 |
| 25 | go_back 收键盘 | 211 | 211 | 0.43 | 14.27 | 14.47 | 35.93 | 100 | 268 | 56 |
| 37（既有） | click 打开抽屉 | 145 | 145 | 1.07 | 21.41 | 21.49 | 32.37 | 100 | 276 | 131 |
| 38（既有） | click 关闭抽屉 | 230 | 230 | 0.70 | 13.42 | 13.47 | 25.56 | 100 | 286 | 56 |
- 22 个动作（4~25）全部 frames=200~355，build/raster/flush 字段齐全（动作 6 有 1 帧 build_pair_missing=1），jank 与 interval 全量计算；`fix1-summary.json` 含每个动作完整字段。37/38 的 `begin_frame_n − pipeline_full_n = draw_n` 精确成立（276−131=145、286−56=230）；fix1 22 个动作中部分存在边界差 ±1（动作 6:349 vs 350、10:335 vs 334、12:322 vs 321 等），均已记录在 fix1-summary.json。
- 兼容/对照（非替代）：若需与旧文本 trace 口径对照，可用 hitrace 文本采集 + `perf-trace-metrics.mjs`（该脚本无 build 字段，不能替代本节强制口径）：
```bash
node --input-type=module -e "import { loadTrace, computeFrameMetrics } from '/home/lsl/dev/dsh-Go-main/tooling/ohos/tests/perf-trace-metrics.mjs'; const m = computeFrameMetrics(loadTrace(process.argv[1])); console.log(JSON.stringify(m, null, 2));" <trace.htrace.txt>
```
旧基线对照读数（仅对比，不替代本轮 Hypium 测量）：reports/perf/baseline.md nova14 Ultra 会话滚动 p50 20.01ms / 超预算 100% / 平均帧 36.4fps；抽屉 19.1fps；reports/perf-opt/round2-verification.md 四场景平均帧 69.37/57.31/67.05/67.83。

## 9. 已知限制与注意事项

- 视频类检测器不可用（缺 perfmonitor.so）：generate_report 只能产 stability.json + detect_result.json（稳定性 7 项）；不要期待 jank 报告文件。
- `trace_streamer_linux` 预处理会告警 `Open config file failed! ... config/config.json exists.`，但会产出 `<id>.sys.db`（SQLite）；本次不影响 stability/detect 结果。
- layout 是 JSON-lines（每行一个元素），不是严格 JSON；解析需逐行 `JSON.parse` 或按文本 grep。
- 坐标是 0~1000 归一化且相对当前滚动位置；滚动后必须重新 layout，不要复用旧坐标。
- 长按用 `long_click({pos})`；输入文本用 `input_text`（先点输入框聚焦）；发送消息前必须按 §5 确认模型。
- 模型 sheet 打开时渠道条默认停在当前模型渠道；Magpie 渠道模型列表很长（>40 项），需要多次 swipe 才能到「V4.1 Flash 1017 · 商汤小浣熊」（约第 4 屏）和底部「思考深度」。
- 抽屉顶部「来过 N 天」会打开「来过的日子」并点亮当天泡泡（改 visits.lit，设备本地状态）；测量节点如需打开，记录打开前状态，避免与既有基线恢复流程冲突。
- 当前会话（SSH）下部分功能按连接能力禁用（终端/导出/Cordis/Bots/Team 等），按清单备注记为不可用并截图。
- 每次 screenshot/layout 显式 save_path；采集日志与输出均在 `/home/lsl/.local/share/hypium-mcp/output`（共享目录，复制所需文件后不要删除他人产物）。
- Hypium 的 output 动作目录编号会跨采集会话复用/覆盖，必须按日志时间/context.json 与动作顺序确认归属，不要只凭最大编号判断；generate_report 会重新预处理 output 下所有 `.sys`，耗时随目录数增加。
- 仅需逐帧、无需 stability/detect 的批次可直接对 `<id>.sys` 执行 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 生成 `.sys.db`（session C/D/Fix-1 批次未调用 generate_report，新 `.sys` 直接转换后归档）。
- 逐帧脚本依赖 Node ≥ 22 的 `node:sqlite`（本机 v26.15.1）；`callstack.name` 可能带 trace_streamer 后缀（如 `|M62`），脚本已剥离；当前 trace 无 `OHOSWindowingViewEmbedder::SubmitFlutterView` 事件，故 `submit_view_ms` 为 null（其余 raster 子阶段齐全）；trace 边界偶发 1 帧 `build_pair_missing=1`（动作 6），checklist 必须注明，不得静默忽略。
- 第三方插件页面（用户/市场额外安装插件提供的面板/画布/设置页/快捷入口/插件 tab 内容/网页插件页）不属于测量范围，不建 checklist 行、不采集逐帧、不计入统计；DSH Go 内置/官方插件页面（插件管理、连接器与 MCP、插件清单、插件配置字段、官方内置面板等）照常测量。官方内嵌 WebView 页面（features/catalog/24 web、settings/remote/17 RemoteWebPage、shell/mode/02 切换到网页界面、settings/page/31 网页版按钮、session/chat/57 DshAppPage 小应用全屏）保留在清单中并标注「内嵌 WebView（非原生内容）」：只测量原生壳层入口/打开关闭动画帧指标，不测网页内部渲染。

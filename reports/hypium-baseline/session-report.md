# Hypium MCP 会话页与 SSH 活动会话测量报告（session 分组）

- 节点：aefa70da-d0d4-4b4f-846f-622dfe2a10db（cycle hypium-baseline）；B 项补测节点 4a621fd9-da6a-4641-9b30-da19f3a5df50（2026-12-30 10:50 ~ 12:55）；C 项 session 原始 trace 重采节点 4a621fd9-da6a-4641-9b30-da19f3a5df50（2026-12-30 13:02 ~ 13:56）；D 项 D1 重采 + 按钮级补测节点 4a621fd9-da6a-4641-9b30-da19f3a5df50（2026-12-30 14:09 ~ 15:20）；Fix-1 修复节点 4a621fd9-da6a-4641-9b30-da19f3a5df50（2026-12-30 15:45 ~ 16:02：detail/07 独立重采 + chat/09、chat/15、detail/17 按钮级补测）
- 设备：nova 14 Ultra（hdc 192.168.1.130:5555，90Hz，fix4 HAP，ccchimneyyy.dsh.go）
- 源码基准：/home/lsl/dev/dsh-Go-main，分支 perf/ohos-frame-smoothness，HEAD e9e650c（只读，未修改）
- 测量时间：2026-12-27 19:14 ~ 20:46；Fix-1 补测 2026-12-28 11:00 ~ 11:34；A 项重测 2026-12-29 19:32 ~ 19:47；B 项补测 2026-12-30 10:50 ~ 12:55；C 项重采 2026-12-30 13:02 ~ 13:56；D 项 D1 重采+按钮级补测 2026-12-30 14:09 ~ 15:20；Fix-1 修复 2026-12-30 15:45 ~ 16:02（Asia/Shanghai）
- 采集工具：Hypium MCP（仅 MCP 操作设备，未用 hdc 点击/滑动）；采集窗口内动作经 start_data_collect → 动作 → stop_data_collect → generate_report，再由 tools/frame-metrics.mjs 复算。B 项未再调用 generate_report（旧 .sys.db 保护），新 `.sys` 直接 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 转换，源库归档 `raw/session/hypium-collect/archive-session-b1/`。C 项同样未调用 generate_report，新 `.sys` 直接 `trace_streamer_linux` 转换，源库归档 `raw/session/hypium-collect/archive-session-c1/`。D 项同样未调用 generate_report，新 `.sys` 直接 `trace_streamer_linux` 转换，源库归档 `raw/session/hypium-collect/archive-session-d1/`（246 个动作，action 1..246，旧 output/1..387 暂存 output-hold-d1 后完整移回）。Fix-1 同样未调用 generate_report，新 `.sys` 直接 `trace_streamer_linux` 转换，源库归档 `raw/session/hypium-collect/archive-session-fix1/`（5 批 66 个动作，action 2..67；action 2..5 在首次 start_data_collect 前无 .sys 为 nosys；旧 output/1..387 暂存 output-hold-fix1 后完整移回）。

## 1. 覆盖统计

| 状态 | 数量 | 占比 |
| --- | ---: | ---: |
| 已测 | 65 | 83.3% |
| 失败 | 2 | 2.6% |
| 不可用 | 11 | 14.1% |
| 未测 | 0 | 0% |
| 合计 | 78 | 100% |

- 78 条 page-inventory 条目全部有且仅有一行：`raw/session/checklist-session.csv`（18 列，与模板完全一致）与 `raw/session/checklist-session.md`。
- 每条均有 screenshot(.jpg) + layout(.json)：`raw/session/screenshots/session-<组>-<编号>.jpg`、`raw/session/layouts/session-<组>-<编号>.json`。
- 65 条有真实 trace（65 已测 = A1 1 + B 12 + C 47 + D1 4 + Fix-1 detail/07 1；D1 重采 chat/23、29、32、33 覆盖为 archive-session-d1 归档库，Fix-1 重采 detail/07 覆盖为 archive-session-fix1 归档库）；2 条失败（chat/45、46，frames=0 占位 + 截图/layout/源码依据）与 11 条不可用（frames=0 占位 + 截图/layout/源码依据）。

## 2. 关键读数

65 条实测 trace 汇总（`raw/session/frames/session-summary.json`）：

- build_p50 中位数：0.69 ms（最大 3.61 ms，session-chat-32 重新回答）
- raster_p50 中位数：9.96 ms（最大 27.86 ms，session-detail-10 QuickPanel 信息面板）
- interval_p50 中位数：11.24 ms（最大 28.04 ms，session-detail-10）
- jank_pct 中位数：55.92%（≥90% 共 24 条；100% 18 条：chat-05/06/07/08/10/22/23/25/26/27/29/30/33/34、detail-10/11/14、ssh-01）
- 最低帧数：session-detail-14（重命名弹窗，114 帧）；最高帧数：session-chat-49（284 帧）
- 前 5 raster_p50：detail-10 27.86、detail-14 26.01、detail-11 24.54、chat-06 22.21、chat-07 22.20（ms）
- 前 5 interval_p50：detail-10 28.04、detail-14 26.12、detail-11 24.59、chat-06 22.28、chat-07 22.26（ms）
- 前 5 build_p50：chat-32 3.61、chat-23 3.58、chat-30 3.48、chat-17 2.97、chat-29 1.87（ms）
- 帧数/间隔/配对校验：65 条实测 trace 0 处违规（per_frame.length == frames；frame_interval.intervals.length == frames-1；|begin_frame_n - pipeline_full_n - frames| ≤ 1）；13 条 frames=0 占位（11 不可用 + 2 失败；per_frame=[]、frame_interval.intervals=[]）。
  - 边界帧差 1 共 27 条（D1 重采 + Fix-1 detail/07 后）：chat-01/05/06/07/08/09/14/15/16/17/21/22/23/24/25/27/35/36/37/42/47/49/53、detail-05/07/11/14（detail/07：281−11−269=1）。
  - build_pair_missing>0 共 8 条（D1 重采后；已在 frames json 与 checklist 备注）：chat-10/12/15/29/30/34/36/49。

## 3. B 项补测（2026-12-30，session 可达未测项逐条结论）

- **chat/17 目标条（已测，action 28，193 帧）**：新对话输入 `/goal 请写一篇 2000 字的文章介绍海洋生态，只输出正文，不要调用任何工具。`（模型 1017+极少，`session-capsule-b1.jpg/json`）→ 出现目标条「目标，请写一篇 2000 字的文章介绍海洋生态…」→ 点击打开 GoalSheet（目标/objective/进行中 · 第 1 / 256 轮/编辑目标/暂停/清除目标）→ 点「清除目标」弹确认（取消/清除）；模型把目标标 complete 后目标条自动隐藏（`goal_dock_state.dart` `_compose`：complete 不显示），以 `/goal clear` 命令清除（界面「已清除目标」）。证据 `session-chat-17.jpg/json`（GoalSheet）、`session-chat-17-bar.jpg/json`、`session-chat-17-clear-dialog.jpg/json`、`session-chat-17-cleared.jpg/json`；副作用：新建会话 session-efaa77f1（/goal 测试，已清除目标）。
- **chat/13 改动卡（已测，action 35，257 帧）**：PTC 模式下模型只调 run_code（138 次 tool/call 全为 run_code），write 在 run_code 内不产生改动卡（`turn_summary.dart` fileChangesOf 只算直接成功的 write/edit 工具调用）；改用**新对话「标准模式」预设**（非 PTC）+ 模型 1017+极少（`session-capsule-b13.jpg/json`）→ 模型直接调用 write 工具写 `.tmp/hypium-probe-change.txt`（`hypium probe` → `hypium probe 2`）→ 轮末出现「改动了 1 个文件 / 查看改动」→ 点开 ChangeDiffPage（本轮改动：hypium-probe-change.txt .tmp +1 −1，第 1 行起，− hypium probe / + hypium probe 2；返回/不换行/复制补丁/复制路径）。证据 `session-chat-13.jpg/json`（ChangeDiffPage）、`session-chat-13-card.jpg/json`（改动卡）、`session-chat-13-turn.frames.json`（发送动作 34）；文件保留于 `.tmp/`。
- **chat/14 输出全文页（已测，action 75，245 帧）**：让模型用 bash 跑 `seq 1 300` 并把完整输出作为 run_code 返回值（13 秒回合）→ 聊天页工具行展开显示 参数/结果，结果折叠（底部「共 300 行 · 1,091 字 / 查看全部」）→ 点「查看全部」进 OutputPage（返回/跳到末尾/复制全文、标题 结果、共 300 行 · 1,091 字、1..300 行全文）。证据 `session-chat-14.jpg/json`（OutputPage）、`session-chat-14-step.jpg/json`（工具行 参数/结果）、`session-chat-14-well.jpg/json`（查看全部条）。
- **chat/30 待确认条（已测，action 86，166 帧）**：+ 面板→权限→「仅可查看」（权限胶囊隐藏）→ 让模型用 bash 写 `.tmp/hypium-approval-probe.txt` → 出现待确认：顶部 ApprovalCard「拒绝 / 允许本次 / 本对话都允许」+ 状态条「等你确认 跑 0:13」→ 点「拒绝」→ 模型回复「执行结果：没有写入成功…审批被拒绝…不会绕过沙箱去写」，文件未创建 → 恢复「完全权限」（权限胶囊「本对话的权限：完全权限」）；审批轮读数「本轮 37 秒 · 3 步 · 314K tokens」（`raw/session/layouts/session-chat-40-restored.json`、`session-restore-final.json`）。证据 `session-chat-30.jpg/json`、`session-chat-30-perm.jpg/json`、`session-chat-30-denied.jpg/json`、`session-chat-30-restored.jpg/json`。**未测**：ApprovalCard「允许本次」「本对话都允许」未测——需在仅可查看权限下新增模型审批轮次产出 bash 审批请求；Fix-1/Fix-2 按约束不发送消息、不调用模型；「拒绝」分支已测（action 86）。
- **chat/31 只读子代理条（不可用）**：LineageSheet→点条目进入子代理会话（「列出工作区文件 · SSH」，可继续型，正常输入框与权限胶囊，无只读条）；源码 `chat_screen.dart:2122-2125` readOnly 仅 `SubagentMode.oneShot`；本 host 子代理 provider 可继续（LineageSheet「可继续」；tool-subagent.js:346 描述对应 continuable=true），无 one-shot provider（Claude Agent/Codex 未安装）；「叫别的 Agent 看看」是 second look sheet（chat_list.dart:1361），不产生 one-shot 子代理会话。证据 `session-chat-31.jpg/json`、`session-chat-47.jpg/json`；frames=0 占位。
- **chat/47 顶栏子代理谱系胶囊（已测，action 38，265 帧）**：顶栏出现「1 个子代理」胶囊 → 点击打开 LineageSheet「1 个子代理」：条目「列出工作区文件 / 可继续 · 18 秒 / 已完成 >」+ 关闭。证据 `session-chat-47.jpg/json`。
- **chat/48 子 Agent 泳道页（不可用）**：AgentLanePage 仅用于外部 Agent（Claude Code/Codex 等）会话中的子代理泳道（`agent_lane_page.dart:17`；入口 `agent_chat_screen.dart:938`、`agent_conversation_panel.dart:1138`）；Antigravity 无历史会话（`session-chat-56` 读不到历史会话）且未发送消息，无子代理泳道条目；frames=0 占位。
- **chat/49 子代理会话详情页（已测，action 42，284 帧）**：Antigravity AgentChatScreen 点标题 → AgentDetailPage（对话详情：Antigravity、历史会话、新对话说明、主机 · SSH、版本 1.6.0、当前渠道 官方登录、权限模式 默认、终端、Agent 设置）；无活跃会话故无 信息/进度/子代理/改动/用量/插件 tab。证据 `session-chat-49.jpg/json`。
- **chat/52 Mermaid 图表预览页（已测，action 43，249 帧）**：模型回复含 ```mermaid（flowchart TD A-->B）→ 渲染 Mermaid 图表 + 「预览」「复制」→ 点「预览」进 MermaidPreviewPage（标题/返回/复制代码/图表）→ 点「复制代码」→ 返回。证据 `session-chat-52.jpg/json`、`session-chat-52-block.jpg/json`。
- **chat/55 外部 Agent 引擎聊天主屏（已测，action 37，275 帧）**：新对话→Agent 引擎「DSH」→ AgentBackendSection（DSH / Claude Agent 未安装 / Codex 未安装 / Antigravity 1.6.0 · ACP 可用 / OpenCode 2.5.1 · ACP 可用 / 管理 Agent）→ 选 Antigravity → AgentChatScreen（顶栏 新对话 · SSH · 查看对话详情 / 模型：默认模型；输入区 Agent 引擎: Antigravity / 权限模式：默认 / 在「默认工作区」中；建议词）；未发送消息；测后切回 DSH。证据 `session-chat-55.jpg/json`、`session-chat-55-sheet.jpg/json`、`session-chat-55-restored.jpg/json`。
- **chat/56 历史会话 sheet（已测，action 40，270 帧）**：AgentChatScreen 输入 `/` → 斜杠面板（新对话/详情/历史会话/登录/切换渠道/终端）→ 点「历史会话 /resume」→ AgentHistorySheet「Antigravity 的历史会话」：读不到历史会话 + 重试。证据 `session-chat-56.jpg/json`。
- **chat/57 小应用全屏页 DshAppPage（已测，action 54，264 帧）**：模型回复含 ```dsh-app（HTML，<title>hypium 探针</title>，一个按钮）→ 聊天内嵌 DshAppLive 卡片（标题 hypium 探针 + 源码/重新运行/全屏）→ 点全屏图标（884,257）进 DshAppPage（关闭/标题 hypium 探针/源码/重新运行；先显示「小应用已停止 · 重新打开」）→ 点「重新打开」全屏运行 → 关闭返回（卡片显示小应用已停止）。证据 `session-chat-57.jpg/json`、`session-chat-57-gone.jpg/json`、`session-chat-57-card.jpg/json`。
- **chat/45 顶栏定时钟（失败）**：① 编辑器新建（选当前对话）因模型选 `target=new_once` 编辑器报「没能创建：对话结束了，但没有创建任务」（该 new_once 任务已删除）；② 模型经 `schedule_create(this_session)` 成功创建 2 个每天 09:00 任务「hypium 本对话探针A/B」（第 4 轮 11 秒·2 步·200K tokens；`session-chat-45.json` 模型回复「两个每天 09:00（Asia/Shanghai）的定时任务都已创建，均绑定当前对话…hypium 本对话探针A/B」，`raw/session/logs/b2-return.json` 同），但顶栏仍无时钟；③ 改由 host RPC `schedule/create` 创建 2 个 `target={kind:session,sessionId:session-3bca753c…}` 活跃任务（schedule.json/catalog 含 `involvedSessionIds=[session-3bca753c…]`、status=active）→ App 内 SchedulesPage（`session-chat-45-schedlist.json`，hypium 本对话探针A/B）显示「全部 2 / 已开启 2」、ScheduleDetailPage（`session-chat-45-detail.json`，hypium 本对话探针A）关联对话=清理一下磁盘空间，这两天少，host RPC 任务详情（`temp/b/lay/dt1.json`，留档 `raw/session/layouts/b2-dt1.json`，hypium 时钟探针B）关联对话=清理磁盘空间与定时任务测试（即 host 后来自动改名的会话标题），但聊天页顶栏始终无时钟胶囊（创建后/切会话/冷重启/改任务名后均无）→ HeaderScheduleSheet 未出现。源码条件见 `chat_header.dart:172`、`state/header_schedule_state.dart:70-96`、`schedule_list_api.dart:9-12`。证据 `session-chat-45.jpg/json`、`session-chat-45-detail.jpg/json`、`session-chat-45-schedlist.jpg/json`、`raw/session/logs/b2-schedule-catalog.json`、`raw/session/logs/b2-return.json`；测后已删全部 5 个任务（编辑器 new_once 1 + 模型 schedule_create 2 + host RPC 2）；frames=0 占位。
- **chat/46 自动化任务详情 sheet（失败）**：仅从顶栏时钟/HeaderScheduleSheet 进入，因 chat/45 顶栏时钟未出现而不可达；证据 `session-chat-46.jpg/json`；frames=0 占位。
- **detail/08 后台 tab（已测，action 58，269 帧）**：模型 bash `run_in_background` 运行 `sleep 120` → 顶栏标题状态「1 个后台任务」；对话详情出现「后台」tab（JobsPage）→「已结束 · 1 / sleep 120 已完成 · 用时 2 分 00 秒 / 引擎重启后清空」；任务结束触发一条通知回合（5.9s）。证据 `session-detail-08.jpg/json`。
- **chat/40 引擎未连接（已测，action 121，275 帧）**：设置→本机引擎页点「停止」并确认（本机引擎 已停止）→ 抽屉主机 sheet「本机 · 已停止」→ 切到本机主机 → 新对话空态「引擎未运行 / 启动后显示你的对话 / 启动引擎」（顶栏 新对话 · 已停止）→ 点「启动引擎」（应用重启）→ 本机引擎 运行中 → 切回 SSH 主机并回到原会话。证据 `session-chat-40.jpg/json`、`session-chat-40-engine.jpg/json`、`session-chat-40-hostsheet.jpg/json`、`session-chat-40-restored.jpg/json`。
- **B12 其余不可用行（逐条结论，均保留不可用）**：chat/28 发送失败条（源码 `state/chat_state.dart:1625/1888` 发送失败态；连接稳定、已实发 ping 成功，条件未触发）；chat/41 生成中出错/重连提示条（条件态未触发；本轮多次连接/切换主机/引擎启停均未出现）；chat/44 确认方式页（`plus_panel.dart:415 _ConfirmModePage` 仅 `_PhoneCard` 在 phoneProvider 启用时打开；OHOS 无手机操控，设置→系统操作替代，phoneProvider enabled=false）；chat/50 媒体查看器（`artifact_preview.dart:1595 ImageViewerPage` 为点击图片，chat/10 已测；`media_viewer.dart:101 MediaViewerPage` 需 AI 生成媒体，主机无图像与视频插件）；chat/51 视频查看器（`media_video_viewer.dart:38` 需视频附件/生成视频）；detail/09 插件 tab（`session_detail_page.dart:185/207-210` 仅官方插件面板非空时显示，当前会话为空；第三方插件排除）；detail/12/19 PR 面板/sheet（`pull_request_panel.dart:114 PullRequestRow` 仅 GitHub PR 显示，当前无 PR）；detail/13 执行主机 sheet（`exec_host_sheet.dart:30 ExecHostRow` 仅 Host 提供执行主机时显示，当前未提供）。

## 4. 失败 / 不可用 / 未测摘要

### 失败（2）
- `session/chat/45` 顶栏定时钟（见 §3；编辑器新建失败 + 模型 `schedule_create(this_session)` 建「hypium 本对话探针A/B」2 任务（200K tokens 轮）+ host RPC 建 target=session 活跃任务后顶栏仍无时钟胶囊，源码条件与原始 catalog/模型返回见 §3/总报告 §5.2）。
- `session/chat/46` 自动化任务详情 sheet（同上，入口依赖顶栏时钟）。

### 不可用（11）
- chat/28 发送失败/重试/继续（条件未触发）；chat/31 只读子代理条（本 host 子代理可继续型，无 one-shot provider）；chat/41 发送失败/重连提示条（条件未触发）；chat/44 确认方式页（OHOS 无手机操控/phoneProvider）；chat/48 子 Agent 泳道页（外部 Agent 无历史会话/未发消息）；chat/50 媒体查看器（无生成媒体/图像与视频插件）；chat/51 视频查看器（无视频附件）；detail/09 插件 tab（无官方插件面板）；detail/12 PR 面板、detail/19 PR 面板 sheet（无 GitHub PR）；detail/13 执行主机 sheet（主机未提供执行主机）。

### 未测（0）
- 无。A 项已把原未测 3 条（chat/29、chat/32、chat/33）在 Fix-1 补测为已测；B 项把 A 项遗留的 12 条可达项（chat/13、14、17、30、40、47、49、52、55、56、57、detail/08）补测为已测，chat/45/46 实测为失败，chat/31/48 等保留不可用并附依据。

## 5. 强制模型确认与发送流程

- 初始 capsule 已为目标：`10-model-capsule-initial.json` / `session-chat-22.json` 显示「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」。
- 打开 ModelSheet 后切到 Magpie 渠道并滚到目标卡片：`session-chat-24-magpie-1017.jpg`、`session-chat-24-magpie-effort.jpg`（思考深度「极少」）；发送前再次确认 capsule：`20-type-ping-capsule.json`（20:34:04，目标模型 + 极少）；Fix-1 前 `21-fix1-pre-send-capsule.json`（2026-12-28 11:08）。
- B 项：测试前当前会话模型为「V4.1 Flash · WorkBuddy，思考深度最高」，发送前切到「V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」并留 capsule 证据：`session-capsule-b1.jpg/json`（/goal 新对话）、`session-capsule-b2.jpg/json`（当前会话，12:03 前）、`session-capsule-b13.jpg/json`（标准模式新对话，12:39）；每次发送前 layout 复读 capsule 文本一致。测后当前会话恢复为 WorkBuddy 免费渠道 DeepSeek V4.1 Flash（胶囊显示「⚡ 免费 · DeepSeek V4.1 Flash」）。

## 6. 设备恢复证据

- 初始状态：`raw/session/screenshots/01-chat-initial.jpg`、`01-chat-initial.json`（聊天页「排查 Magpie 缓存命中率与会话路由 (1) · SSH · 默认工作区」）。
- 恢复后状态：`30-final-state.jpg/json`、`31-fix1-final-state.jpg/json`（Fix-1 后）；B 项结束（12:53）：`raw/session/screenshots/session-restore-final.jpg`、`raw/session/layouts/session-restore-final.json`（聊天页「清理磁盘空间与定时任务测试 · SSH · 默认工作区」、已连接、键盘收起、权限胶囊「本对话的权限：完全权限」；模型胶囊文本「模型：⚡ 免费 · DeepSeek V4.1 Flash」见 `raw/session/layouts/b2-final.json`（`temp/b/lay/final.json` 留档；`session-restore-final.json` 本身无模型文字））。
- 恢复动作：B 项结束切回原会话、关闭 sheet/键盘；权限由「仅可查看」恢复「完全权限」（并确认「开启完全权限？」弹窗）；模型恢复 WorkBuddy 免费 DeepSeek V4.1 Flash；引擎由停止恢复运行中；主机由本机切回 SSH；定时任务全部删除（catalog 空）。
- 副作用说明：见总报告 §5.4「B 项重测副作用」：当前会话新增多轮（6 步轮、seq 1 300 轮、审批轮、后台任务通知轮、定时任务创建轮）、新会话 2 个（/goal 测试 session-efaa77f1、标准模式 chat/13 会话）、`.tmp/hypium-probe-change.txt` 保留、子代理 1 个、后台 sleep 120 自然结束、模型/权限/引擎/主机已恢复。

## 7. 采集归档与数据完整性

- 采集批次目录：`raw/session/hypium-collect/s01..s08`（原 10 批）、`archive-session-a1`（A 项 chat/03；主归档 `raw/session/hypium-collect/archive-session-a1/1/1.sys.db`，`output/archive-session-a1/1/1.sys.db` 为同 sha `43000e98…` 的 output 副本）、`archive-session-b1`（B 项 9 批：b1-goal 31、b9-agent 12、b3-ui 29、b4-out 18、b5-approval 15、b11-engine 36、b13-change 3、b2b-nav 33、b2b-nav2 43，共 220 个动作目录；`trace-sizes.txt` 151 行 = 144 条记录（含 sha256）+ 7 注释行；`stability.json`、`detect_result.json`（37 条））、`archive-session-c1`（97 批 248 个动作；`trace-sizes.txt` 346 行 = 98 注释 + 248 记录含 sha）、`archive-session-d1`（12 批 246 个动作；`trace-sizes.txt` 260 行 = 14 注释 + 246 记录，其中 245 条含 sha256 + 1 条 `d1-model/1 nosys` 无 sha）、`archive-session-fix1`（5 批 66 个动作，action 2..67；`trace-sizes.txt` 73 行 = 7 注释 + 66 记录，其中 62 条含 sha256 + 4 条 nosys 无 sha：action 2..5）。
- 日志：`raw/session/logs/s01...s08.log` + `b1-20261230-105043.log`、`b1-20261230-113533.log`（B 项）+ `b2-schedule-catalog.json`、`b2-return.json`（chat/45 模型 schedule_create 轮 layout）。
- B 项数据完整性：hypium-mcp 在 10:50、11:09、11:32、12:32 左右多次重启（action_id 从 1 重排）；B 项新动作目录全部移入 `output/archive-session-b1/`，旧 `output/1..387` 暂存 `output-hold-b1` 后完整移回 `output/`（未改写旧库）；B 项未调用 generate_report（新 `.sys` 直接 trace_streamer 转换）。
- C 项重采与归档（2026-12-30 13:02 ~ 13:56，节点 4a621fd9）：
  - 范围：47 条有 trace 行重采并覆盖 checklist 行（ssh/01、ssh/02；chat/01、02、04、05、06、07、08、09、10、11、12、15、16、18、19、20、21、22、24、25、26、27、34、35、36、37、38、39、42、43、53、54；detail/01、02、03、04、05、06、10、11、14、15、16、17、18），另补 6 个补充帧文件（session-ssh-02-export/team/dsbot/cordis/network、session-chat-16-timeline）。chat/04↔chat/38、chat/21↔chat/42、chat/02↔detail/01 各自共用同一次动作 trace 并分别更新两行；chat/23、29、32、33 涉及发送/模型调用，C 项未重采（避免额外 token 与新增对话），原库已覆盖、保留既有落盘逐帧读数（**D 项 D1 已于 2026-12-30 14:15~14:31 重采并归档，见 §9**）。
  - 归档：每批动作后立即 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 转换，`<id>.sys.db` + `context.json` 复制到 `raw/session/hypium-collect/archive-session-c1/<batch>/<id>/`，并在 `archive-session-c1/trace-sizes.txt` 追加 `batch/id <bytes> sha256=<sha> func=<func>`（346 行 = 98 注释行 + 248 条去重记录）；随后把 output 根下新动作目录整体移入 `output/archive-session-c1/<batch>/<id>/`。C 项共 97 批、248 个动作（action 1..248，2026-12-30 13:04:43 ~ 13:56:12），全部归档并核对 `context.json` func_name 一致（0 bad / 0 missing）。
  - 进程与旧库保护：C 项开始时 hypium-mcp 已于 13:03:50 重启（action_id 从 1 重排；前一次 B 项进程停在 79）；先将旧 `output/1..387` 整体移至 `output-hold-c1`，每批归档后移除 output 根新目录，结束时把旧 `output/1..387` 完整移回 `output/`（未改写旧库）。C 项未调用 generate_report（避免重写 output 根 387 个 .sys.db）。
  - 可复算性（现行 `temp/verify-final.py` 复算，Fix-2 后）：session 65 条有 trace 行 **65/65 可复算** = A1 的 chat/03（`raw/session/hypium-collect/archive-session-a1/1/1.sys.db`，与 `output/archive-session-a1/1/1.sys.db` 同 sha）+ B 项 12 行（`archive-session-b1`）+ C 项 47 行（`archive-session-c1`）+ D1 4 行（`archive-session-d1`）+ Fix-1 detail/07（`archive-session-fix1/fix1-detail07/6/6.sys.db`）；65/65 源库 sha 匹配。历史口径：C 项后 60 条可复算（其余 4 条 D1 重采 + detail/07 交叉引用）；D1 后 64/64 可复算（detail/07 仍交叉引用 features/catalog/09）；Fix-1 后 65/65（detail/07 独立重采，不再交叉引用）。
  - 设备状态与副作用：未发送消息、未调用模型（当前会话胶囊「模型：Deveco/DeepSeek V4.1 Flash 1017」，新对话空态「模型：⚡ 免费 · DeepSeek V4.1 Flash」）；当前会话新增 2 条计划模式系统消息（开/关已还原）；新建空对话 1 次（未发送）；剪贴板被复制动作改变；设置→界面「左滑打开」临时开启（action 215）并恢复关闭（action 246）；重命名对话框已取消（action 227）；会话滚动回底部、输入框清空、键盘收起；主机 SSH/权限 完全权限/模型/会话未变。
- 历史数据完整性：s06 重启导致 27 个动作仅 context 无 trace（detail/15、16 已重采）；s08 `trace-sizes.txt` 为 action 4~69（66 个动作）；原 `output/1..69` 已被 settings 批次覆盖为 `output/1..387`（原库不存在）。
- 第三方插件内容排除（未建 checklist 行、未采集、未计数）；官方内嵌 WebView（DshAppPage）仅测原生壳层入口/打开关闭帧指标，不测网页内部渲染。

## 9. D 项：D1 重采（chat/23、29、32、33）与按钮级补测（D2）（2026-12-30 14:09 ~ 15:20）

### 9.1 D1 重采（4 条，全部覆盖为可复算）

- 模型确认：14:15 在 ModelSheet 切到 Magpie 渠道「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度「极少」，capsule 证据 `raw/session/screenshots/session-capsule-d1.jpg`、`raw/session/layouts/session-capsule-d1.json`（layout 文本含「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」）；发送前 layout 复读一致。
- chat/23（主 action 25 发送 ping；补充 30/31 停止生成、51 长按发送→发送方式、52 排队、53 改为插话）：发送 ping →「生成中·可直接插话」+「停止生成」；发送「请从1数到500」→ 点「停止生成」→「已停止」、回复停在 1..33、本轮 8.1 秒·1 步；长按发送：非生成中=接着说（启动语音输入，源码 `chat_screen.dart:1153-1166` `_sendOptions`），生成中=发送方式 sheet（插话/排队/接着说，`composer.dart:764-796`）；选「排队」→「排队中 · 本轮结束后发送」+ 立即发送/改为插话/撤回。证据 `session-chat-23.jpg/json`、`session-chat-23-sending/-stop/-sendmode/-queue.jpg/json`；frames `session-chat-23.frames.json` + `-stop/-sendopts/-queue`。
- chat/29（主 action 42 生成中发送；补充 43 撤回、45 立即发送、52 排队）：生成中（run_code sleep 60）发送「ok」→「插话 · 下一步生效」+「立即发送」「撤回」；点「撤回」后状态条消失、ok 回到输入框；重发后点「立即发送」→ 当轮立即结束（本轮 1 分 01 秒·1 步·382K tokens）并把 ok 作为下一步发送。证据 `session-chat-29.jpg/json`、`session-chat-29-withdraw/-sendnow/-queue.jpg/json`；frames `session-chat-29.frames.json` + `-withdraw/-sendnow/-queue`。
- chat/32（主 action 56 重新回答；补充 65 从这里分叉）：长按 AI 回复 → 选区工具条（复制/引用/朗读/更多）→ 更多 → 消息操作 sheet（复制/选择文字/引用/分享/朗读/叫别的 Agent 看看/重新回答/从这里分叉）；点「重新回答」→ 同一对话生成第 2 版（2/2，保留原回答），并发 layout 捕获 SnackBar「正在重新回答」；「从这里分叉」→ 新对话「排查 Magpie 缓存命中率与会话路由 (1)」自动切换、原对话不变（测后切回原对话，action 68）。证据 `session-chat-32.jpg/json`、`session-chat-32-regen.jpg/json`（layout 含「正在重新回答」）、`session-chat-32-menu/-branch.jpg/json`；frames `session-chat-32.frames.json` + `-fork`。
- chat/33（主 action 60 上一版；补充 62 下一版）：多版本导航「< 2/2 >」→ 左箭头 → 1/2（原回答）→ 右箭头 → 2/2（重新回答版）。证据 `session-chat-33.jpg/json`（1/2）、`session-chat-33-v1/-v2.jpg/json`；frames `session-chat-33.frames.json` + `-next`。
- 归档：`raw/session/hypium-collect/archive-session-d1/` 共 12 批 246 个动作（action 1..246，2026-12-30 14:11 ~ 15:19；d1-model 23、d1-chat23 13、d1-chat29 17、d1-chat32-33 9、d1-chat32-fork 6、d1-chat16-timeline 20、d1-chat18-usage 8、d1-chat19-perm 7、d1-chat24-model 42、d1-chat17-goal 22、d1-detail 15、d1-quickpanel 64）；`trace-sizes.txt` 260 行 = 14 注释 + 246 条去重记录（245 条含 sha256 + 1 条 `d1-model/1 nosys`=action 1 在采集窗口外无 sha）；旧 `output/1..387` 暂存 `output-hold-d1` 后完整移回 output 根，未改写旧库；未调用 generate_report。

### 9.2 按钮级补测（D2）

| 行 | 控件/动作 | 结果 | 证据 / action_id / frames | 未测原因 |
| --- | --- | --- | --- | --- |
| session/chat/16 | 时间线 sheet：任务 6/时间脉络 tab、展开任务、详情、暂停、留言、优先级（无/P0/P1/P2/P3）、关闭 | 任务/时间脉络 tab 切换（19→20 条）；展开未完成任务出现 详情/暂停/留言/优先级；优先级设 P1 后恢复无；暂停已发（时间脉络 19→20）；留言面板开→关闭未发送；组卡片无「全部笔记/收起清单」开关 | `session-chat-16-btn-*.jpg/json`；action 69/70/71/72/75/76/78/85/86；`session-chat-16-btn-*.frames.json`（9 个） | 未发现「全部笔记/收起清单」开关（组卡片无笔记） |
| session/chat/18 | 用量 sheet：上下文/本对话区块、滚动、低余额提醒、关闭 | 上下文 76% 392K/512K；低余额提醒 低于¥5→低于¥1→低于¥5；关闭；去充值未点 | `session-chat-18-btn-*.jpg/json`；action 89~96；`session-chat-18-btn-*.frames.json`（5 个） | 去充值为外部浏览器跳转（`balance_widgets.dart` launchUrl externalApplication），未点以免离开 DSH Go |
| session/chat/19 | 权限 sheet：仅可查看/工作区内修改/完全权限 | 完全权限→仅可查看→点完全权限弹「开启完全权限？」确认→恢复完全权限（✓） | `session-chat-19-btn-*.jpg/json`；action 97~103；`session-chat-19-btn-*.frames.json`（3 个） | 工作区内修改未测（D2 未点击；可无 token 补测、非不可达，属残余未测项；仅可查看/完全权限及确认弹窗已测） |
| session/chat/24 | ModelSheet：渠道条滑动、CodeGenie 渠道、模型卡、管理模型、关闭 | 渠道条滑到 Magpie/CodeGenie；点模型卡 V4.1 Flash 1017（CodeGenie）；管理模型页 6 渠道/新对话默认；关闭 | `session-chat-24-btn-*.jpg/json`（6 个）+ `session-settings-ui-btn-leftswipe-on/off.jpg/json`（2 个，与 detail/10 共享）；action 107/112/159/213/221/222/223/234；`session-chat-24-btn-*.frames.json`（8 个：channel 107 / channel-cg 221 / close 223 / manage 112 / manage2 234 / modelcard 222 / leftswipe-on 159 / leftswipe-off 213） | 原 Deveco/DeepSeek V4.1 Flash 1017 在 6 个渠道模型列表未出现，测后恢复为 CodeGenie V4.1 Flash 1017（低） |
| session/chat/17 | GoalSheet：/goal 建目标、编辑目标、保存、恢复、暂停、清除目标 | /goal 建临时目标→GoalSheet（目标/第 1/256 轮/编辑目标/恢复/清除目标）；编辑保存为「临时目标D1按钮补测（已编辑）」；恢复→暂停；清除目标确认→目标条消失；编辑/恢复触发模型续跑 2 轮（15 秒·3 步·774K tokens、24 秒·4 步·1.17M tokens，均「已中断」；`session-restore-d1.json`、`session-chat-17-btn-save.json`、`session-chat-17-btn-clear-confirm.json`） | `session-chat-17-btn-*.jpg/json`；action 114~135；`session-chat-17-btn-*.frames.json`（7 个） | 无 |
| session/detail/02 | 轨迹 tab：查看步骤 | 展开思考/run_code 步骤 | `session-detail-02-btn-steps.jpg/json`；action 137；frames 1 个 | 无 |
| session/detail/04 | 文件 tab：tab 切换、目录树展开 | 文件 tab 显示工作区树；展开 docs 目录 | `session-detail-04-btn-*.jpg/json`；action 138/139；frames 2 个 | 无 |
| session/detail/18 | 文件预览页：分享、更多操作、复制路径 | 分享面板（图片/文件）；更多操作（打开/用其他应用打开/分享/保存到文件/复制路径）；复制路径成功 | `session-detail-18-btn-*.jpg/json`；action 146/147/149/150；frames 4 个 | 「用其他应用打开」「保存到文件」未点（会离开应用/写文件） |
| session/detail/10 | QuickPanel：左滑打开、信息/插件 tab、终端、本机引擎 | 设置→界面临时开「左滑打开」→ 右向左滑出 QuickPanel（信息 41 步/76% 上下文/模型/权限/计划模式；插件 tab）；终端页（新建/关闭终端）；本机引擎页（运行中 127.0.0.1:39919）；测后关「左滑打开」 | `session-detail-10-btn-*.jpg/json`、`session-settings-ui-btn-leftswipe-*.jpg/json`；action 159/163/164/176/213；frames 3 个 | 「打开完整页面」「设置」入口未在 QuickPanel 内点（设置页已在 §o2 验证；打开完整页面=对话详情已测） |
| session/detail/11 | QuickPanel 标签：信息/插件 | 信息与插件 tab 切换 | 实际 tab 切换证据：`session-detail-10-btn-plugins-tab.jpg/json` + `session-detail-10-btn-plugins-tab.frames.json`（action 164，176 帧，计在 detail/10 名下）；本行补充帧 `session-detail-11-btn-rename.frames.json` 的 layout 为「重命名对话」对话框（action 166，131 帧，与 detail/14-btn-rename 同库同帧，系命名错位，保留在 62 个按钮 frames 中） | 无 |
| session/detail/14 | 重命名对话：保存/关闭 | 重命名保存临时名「…D1」→ 改回原名；取消已由 C1 action 227 实测（`archive-session-c1/c91-cancel/227/227.sys.db`，重命名对话框取消、标题未改；未单独生成 frames 文件），D2 未单独点 | `session-detail-14-btn-*.jpg/json`；action 166/170/175；frames 3 个 | 取消：C1 action 227 已测（见左）；D2 未单独点 |
| session/chat/21 | + 面板：相册/拍照/文件/生成/语音通话/本对话/系统操作 | + 面板逐项可见（a8-cancel/action 35 与 q1-plus/action 179）；点开上下文、权限、确认方式 | `session-chat-21-btn-plus.jpg/json`；action 179；frames 1 个 | 生成=C1 session/chat/36（action 56，媒体生成 sheet：图像与视频，本机无插件）；相册/拍照/文件=C1 session/chat/37（action 59/62/65，系统选择器均已打开并取消返回）；语音通话=chat/03（A1 已测） |
| session/chat/42 | 系统操作页（确认方式→） | 系统操作 已开启 只读查看（能做的 4 项） | `session-chat-42-btn-sysop.jpg/json`；action 180；frames 1 个 | 未切换系统操作开关（应用设置） |
| session/chat/43 | 系统操作页（同 chat/42） | 同上 | 同上 | 同上 |

| session/chat/09 | ArtifactPreviewPage（文本文件 patch-fast-pool-auto.cjs）：复制、分享、更多操作、sheet 内复制路径 | 复制（action 25，275 帧，0.63/8.84/11.17ms，jank 54.74%）；分享（action 26，203 帧，0.67/15.18/15.27ms，jank 96.04%，App 内「分享」弹窗：分享图片预览/图片/文件/关闭）；更多操作（action 28，245 帧，0.60/12.66/12.84ms，jank 86.48%，sheet：预览/打开/用其他应用打开/分享/保存到文件/复制路径/关闭）；复制路径（action 29，272 帧，0.62/8.18/11.08ms，jank 46.86%，sheet 关闭）；入口 action 24 文件链接打开文本预览 | `session-chat-09-btn-*.jpg/json`；`session-chat-09-btn-*.frames.json`（4 个，源库 archive-session-fix1/fix1-chat09/25、26、28、29） | 「用其他应用打开」「保存到文件」「打开」未点（会离开应用/写文件）；复制 toast 未捕获 |
| session/chat/15 | ArtifactPreviewPage（图片 which-comment-to-delete.png）：保存到相册、系统授权允许、分享、更多操作 | 保存到相册（action 58，280 帧，0.71/7.75/11.11ms，jank 49.82%）→ 系统弹窗「允许 DSH Go 保存 1 张图片？禁止/允许」→ 允许（action 59，277 帧，0.68/8.43/11.10ms，jank 48.19%，弹窗关闭返回预览页）；再次保存到相册（action 60，281 帧）→ 再次允许（action 61，285 帧）；分享（action 62，251 帧，0.64/12.16/12.23ms，jank 79.60%，App 内「分享」弹窗）；更多操作（action 64，273 帧，0.54/10.68/11.17ms，jank 54.41%，sheet 同 chat/09） | `session-chat-15-btn-*.jpg/json`（savealbum/allow/savealbum2/allow2/share/more）；`session-chat-15-btn-*.frames.json`（6 个，源库 archive-session-fix1/fix1-chat15/58、59、60、61、62、64） | 「用其他应用打开」「保存到文件」「打开」未点；get_toast 未捕获到 Toast；副作用：点允许 2 次，图片写入系统相册 |
| session/detail/17 | 产出的文件页 → ArtifactPreviewPage 按钮（与 chat/15 同页共享） | 同 chat/15：保存到相册/允许（action 58/59）、分享（62）、更多操作（64） | 证据 `session-chat-15-btn-*.jpg/json`（同页共享）；`session-detail-17-btn-*.frames.json`（4 个，源库同 chat/15 的 58/59/62/64，sha 一致） | 同 chat/15 |

**D2 未做按钮级补测的行与原因（Fix-2 后）**：chat/09、chat/15、detail/17 已于 Fix-1 补测（见上表与 §10）；仍保留 D2 原结论的：chat/52 MermaidPreviewPage（需模型产出 mermaid 回复；B 轮已测页面/复制代码）；chat/57 DshAppPage（需模型产出 dsh-app 回复；B 轮已测源码/重新运行/全屏/关闭/重新打开）；chat/47 LineageSheet（需子代理条目；B 轮已测条目/关闭）；chat/56 AgentHistorySheet（需外部 Agent 历史会话 sheet；B 轮已测重试）；chat/13 ChangeDiffPage（需 write 改动卡；B 轮已测不换行/复制补丁/复制路径/返回）；chat/14 OutputPage（需 bash 长输出；B 轮已测跳到末尾/复制全文/返回）；chat/30 ApprovalCard（拒绝已测 action 86；「允许本次/本对话都允许」未测——需在仅可查看权限下新增模型审批轮次产出 bash 审批请求，Fix-1/Fix-2 不发送消息、不调用模型）；chat/46 失败行无按钮级。以上未重做原因均为「需新增模型轮次产出特定内容」或「B 轮已测且无新增入口」，未在 D/Fix-1 项消耗额外发送 token。

- **62 个按钮级 frames 与 §9.2 逐行对应核对（Fix-2）**：chat/16 ×9（action 69/70/71/72/75/76/78/85/86）、chat/18 ×5（91/92/93/94/96）、chat/19 ×3（99/100/103）、chat/24 ×8（107/112/159/213/221/222/223/234）、chat/17 ×7（123/124/128/130/132/134/135）、detail/02 ×1（137）、detail/04 ×2（138/139）、detail/18 ×4（146/147/149/150）、detail/10 ×3（163/164/176）、detail/11 ×1（166，实为重命名对话框，与 detail/14-btn-rename 同库同帧）、detail/14 ×3（166/170/175）、chat/21 ×1（179）、chat/42 ×1（180，chat/43 共用、无独立 frames）、Fix-1 chat/09 ×4（25/26/28/29）、chat/15 ×6（58/59/60/61/62/64）、detail/17 ×4（58/59/62/64），合计 62 个；其中 action 166 有两份 frames（detail-11-btn-rename 与 detail-14-btn-rename 同源），chat/43 与 chat/42 共用 action 180。

## 8. 产物清单

- 清单：`raw/session/checklist-session.csv`、`raw/session/checklist-session.md`
- 证据：`raw/session/screenshots/`、`raw/session/layouts/`（含 D 项新增 session-capsule-d1、session-chat-23/29/32/33 系列与 session-*-btn-*.jpg/json 共 49 组；Fix-1 新增 session-chat-09-btn-* 4 组、session-chat-15-btn-* 6 组，并重采 session-detail-07.jpg/json）
- 逐帧：`raw/session/frames/session-<组>-<编号>.frames.json/.jsonl`（78 行 + 补充动作 21 + D 项 `session-*-btn-*.frames.json` 48 + Fix-1 `session-detail-07.frames.json` 重采与 `session-*-btn-*.frames.json` 14，共 161 个 frames 文件）+ `session-summary.json`（Fix-1 后 detail/07 已更新为 action 6/269 帧/0.59/8.02/11.18ms/jank 52.99%，source 指向 archive-session-fix1 且 sha256 一致）
- 归档：`raw/session/hypium-collect/`（10 批 + archive-session-a1 + archive-session-b1 + archive-session-c1（97 批 248 个动作，`trace-sizes.txt` 346 行）+ archive-session-d1（12 批 246 个动作，`trace-sizes.txt` 260 行）+ archive-session-fix1（5 批 66 个动作，`trace-sizes.txt` 73 行））、`raw/session/logs/`
- 节点报告：`.superworker/nodes/aefa70da-d0d4-4b4f-846f-622dfe2a10db/report.md`；B 项回执：`.superworker/nodes/4a621fd9-da6a-4641-9b30-da19f3a5df50/temp/exec-B-report.md`；C 项回执：`.superworker/nodes/4a621fd9-da6a-4641-9b30-da19f3a5df50/temp/exec-C-report.md`；D 项回执：`.superworker/nodes/4a621fd9-da6a-4641-9b30-da19f3a5df50/temp/exec-D-report.md`；Fix-1 回执：`.superworker/nodes/4a621fd9-da6a-4641-9b30-da19f3a5df50/fix-1.md` 与 `report.md`；过程脚本与临时数据：节点 `temp/`（含 `temp/verify-final.py`、`temp/fix1/recount.py`、`temp/b/verify_b.py`、`temp/c/verify_c.py`、`temp/d/verify_d.py`、`temp/d/run_batch.mjs`、`temp/fix1/run_batch.mjs`、`temp/d/archive_d2.py`、`temp/fix1/archive_fix1.py`、`temp/d/action-map.json`）


## 10. Fix-1：detail/07 独立重采与 chat/09、chat/15、detail/17 按钮级补测（2026-12-30 15:45 ~ 16:02）

- 约束与方式：仅 Hypium MCP 操作设备；未调用 generate_report；未发送消息、未调用模型（设备会话「排查 Magpie 缓存命中率与会话路由」保持 SSH、模型未变、权限 完全权限、键盘收起）；新 `.sys` 直接 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 转换；新动作 66 个（action 2..67，5 批：fix1-detail07 2..8、fix1-artifacts-nav 9..12、fix1-chat09 13..31、fix1-chat15 32..66、fix1-restore 67）归档到 `raw/session/hypium-collect/archive-session-fix1/`（62 个 .sys.db + 4 个 nosys 动作 context.json；`trace-sizes.txt` 73 行 = 7 注释 + 66 记录，62 条含 sha256 + 4 条 nosys 无 sha，sha 无重复），并同步 `output/archive-session-fix1/`；旧 `output/1..387` 暂存 `output-hold-fix1` 后完整移回 output 根。
- detail/07（m10，独立重采，替代原 features/catalog/09 交叉引用）：入口 全部功能→当前对话→子代理（当前会话无子代理时从标题胶囊进详情默认不显示子代理 tab，需从全部功能入口以初始 tab=子代理 打开）→ SessionDetailPage 子代理 tab（已选「子代理」；共 10 轮/用时 16:36/步骤 41/改动文件 0；空态「没有派出子代理」）；action 6，269 帧，build 0.59 / raster 8.02 / interval 11.18ms / jank 52.99%，边界帧差 1，build_pair_missing 0；证据 `session-detail-07.jpg/json`（重采覆盖）、`session-detail-07.frames.json/.jsonl`（源库 archive-session-fix1/fix1-detail07/6/6.sys.db，sha 一致）；checklist 与 session-summary 已更新，session 65/65 可复算。
- chat/09（m4，文本 ArtifactPreviewPage）：从聊天页文件链接 patch-fast-pool-auto.cjs 进入（action 24）；按钮级 4 个：复制 action 25（275 帧）、分享 action 26（203 帧，App 内分享弹窗）、更多操作 action 28（245 帧，sheet：预览/打开/用其他应用打开/分享/保存到文件/复制路径/关闭）、复制路径 action 29（272 帧）；证据 `session-chat-09-btn-copy/share/more/copypath.jpg/json` + `.frames.json`（4 个）。
- chat/15 与 detail/17（m4，图片 ArtifactPreviewPage which-comment-to-delete.png）：从聊天页「生成了 1 个文件」卡进入（action 57）；按钮级：保存到相册 action 58（280 帧）→ 系统授权弹窗「允许 DSH Go 保存 1 张图片？禁止/允许」→ 允许 action 59（277 帧）→ 返回预览页；再次保存到相册 action 60（281 帧）→ 再次允许 action 61（285 帧）；分享 action 62（251 帧，App 内分享弹窗）；更多操作 action 64（273 帧）；证据 `session-chat-15-btn-savealbum/allow/savealbum2/allow2/share/more.jpg/json` + `.frames.json`（6 个）；detail/17 与 chat/15 同页共享（`session-detail-17-btn-savealbum/allow/share/more.frames.json` 4 个，源库同 chat/15 的 58/59/62/64）。副作用：系统授权点允许 2 次（图片写入系统相册，未删除）；剪贴板被复制/复制路径改变；get_toast 未捕获到 Toast。
- chat/30（m4 备注）：ApprovalCard「允许本次」「本对话都允许」未测，原因：需在仅可查看权限下新增模型审批轮次产出 bash 审批请求；Fix-1/Fix-2 按约束不发送消息、不调用模型；「拒绝」分支已测（action 86）；审批轮读数 314K tokens（`session-chat-40-restored.json`、`session-restore-final.json`）。
- 设备恢复：返回原会话并点「回到底部」（action 67），键盘收起、输入框空、权限 完全权限、主机 SSH、计划模式关；恢复后截图/layout 见 `temp/fix1/shots/fix1-final.jpg`、`temp/fix1/lay/fix1-final.json`。
- 说明：Fix-1 前导航探针（15:45:41）曾以 action 1 覆盖旧 `output/1/context.json`（1.sys/1.sys.db 未变），已按 A2 宠物长按恢复为 `{"func_name": "long_click", "id": "1"}`；旧 `output/1..387` 已完整移回。

## 11. Fix-2（review-2 m1..m10 修复，2026-12-30 16:33~17:00）

- 约束：零设备写操作（仅 1 次只读 get_current_app+layout 探针确认设备状态，未点击/未截图）、零发送、零模型调用（仅文档/raw 副本/checklist 备注与校验脚本更新）；未改源码/测试/夹具/系统设置/App 设置；未调用 generate_report；未 git commit/push；未派 subagent。
- raw 更新：`raw/features/` 的 features/artifacts/01 现行证据副本（`features-artifacts-01.jpg/json` 与 `.frames.json/.jsonl` 均为 session-chat-09 现行 C1 副本，action 38、246 帧，source 指向 `archive-session-c1/c17-codecopy/38/38.sys.db` sha 一致；`features-summary.json` 行与 note 同步）；`raw/session/layouts/b2-final.json`（`temp/b/lay/final.json` 留档，模型胶囊文本「模型：⚡ 免费 · DeepSeek V4.1 Flash」）、`raw/session/layouts/b2-dt1.json`（`temp/b/lay/dt1.json` 留档，host RPC 任务详情「关联对话 清理磁盘空间与定时任务测试」）；raw 计数 layouts 1150→1152（session 211→213），screenshots/frames/logs/context 不变。
- checklist 备注修正：chat/19（工作区内修改未测真实原因）、chat/21（生成=C1 chat/36、相册/拍照/文件=C1 chat/37）、chat/24（action 107/112/159/213/221/222/223/234 与 leftswipe 证据归属）、chat/30（未测：需新增模型审批轮次；审批轮 314K）、chat/45（三条创建路径、关联对话引文与 b2-dt1.json、建删 5 任务）、detail/07（边界帧差 12→1 笔误）、detail/11（tab 切换证据为 detail/10-btn-plugins-tab，本行 btn-rename 实为重命名对话框）、detail/14（取消=C1 action 227，`archive-session-c1/c91-cancel/227/227.sys.db`）。
- 报告更新：baseline-report（§0/§1.2/§2.1/§2.2/§2.3/§2.4/§5.2/§5.4）、summary-report（§1/§2/§5/§6/§8，删除 §8 重复旧段）、features-report（§1/§2/§3/§6）、本文件（§2/§3/§6/§9.2/§10）；读数变化：边界帧差 100（features 20）、features p50 build 0.61ms / jank 55.56%、有真实 trace 293 行、定时任务建删 5 个、token 披露补全（B 审批轮 314K、子代理 36.8K、A1 505K、D 约 6.2M+ 与 6 条用户消息）。

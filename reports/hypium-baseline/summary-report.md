# Hypium 基线测量汇总报告（2026-12-29 汇总；2026-12-30 补测 B r6 统一口径）

- 汇总节点：5d3dfaa3-0129-4226-85be-0a158511cd07（2026-12-29，纯汇总）；补测 B 统一更新节点：9a623b90-edee-41c7-9a80-573b0d0efe6b（2026-12-30，r1~r6，纯文档/校验，未操作设备、未改源码/测试/夹具/系统设置/App 配置）。
- 性质：基线数据汇总与复核，不修改 raw 测量读数（仅 r6 重建被 r5c 覆盖的 2 对主 frames 并保留 reenter 补充件，见 §8）。
- 最新口径（2026-12-30 23:xx Asia/Shanghai）：page-inventory 448 行（排除 4 行第三方插件）→ 可测 444 行；checklist 444 行 = **328 / 2 / 114 / 0**（已测 328 / 失败 2 / 不可用 114 / 未测 0）（已测覆盖率 73.9%，已测+失败 74.3%）。

> 分组已测：shell 46、session 65、settings 86、features 58、other 73。

## 1. 覆盖与状态

| 分组 | page-inventory | 排除 | 可测 | 已测 | 失败 | 不可用 | 未测 | 覆盖率（已测/可测） | 已测+失败/可测 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| shell | 68 | 0 | 68 | 46 | 0 | 22 | 0 | 67.6% | 67.6% |
| session | 78 | 0 | 78 | 65 | 2 | 11 | 0 | 83.3% | 85.9% |
| settings | 131 | 0 | 131 | 86 | 0 | 45 | 0 | 65.6% | 65.6% |
| features | 83 | 4 | 79 | 58 | 0 | 21 | 0 | 73.4% | 73.4% |
| other | 88 | 0 | 88 | 73 | 0 | 15 | 0 | 83.0% | 83.0% |
| **合计** | **448** | **4** | **444** | **328** | **2** | **114** | **0** | **73.9%** | **74.3%** |

- 分组计数：shell 46/0/22/0、session 65/2/11/0、settings 86/0/45/0、features 58/0/21/0、other 73/0/15/0（已测/失败/不可用/未测）；checklist 444 行与 inventory 448 行（排除 4 行：features/plugin-panel/01、plugin-canvas/01、plugins/20、plugins/21）逐条对应，缺失 0、多余 0、重复 0。
- 有真实 trace 334 行 = 已测 328 行 + 6 条不可用带实际逐帧行（settings/appearance/07、11、remote/13；shell/drawer/19、26；other/launch/01）；0 帧占位 110 行（108 不可用 + 2 失败：session/chat/45、46）；未测 0。
- 补测 B 改判 35 行由不可用→已测：settings page/06、media/01、media/02、remote/14、remote/19；shell drawer/15、drawer/24；features schedules/01、jobs/01、hive/02、hive/05、hive/06；other 23 行（tavern 02/04/05/07/08/24/25/26/29/30/31/34/35/36/37/38/39/40/42/43/44、workshop/04、share_code/04）。另 6 条不可用行补实际逐帧，features/catalog/15、other/tavern/23 补按钮/补充证据；r5c 新增 36 条按钮级 frames（settings/media/01 17、remote/19 5、catalog/15 8、hive/06 6），r5/r5b 新增 8 条视频 B 加载态 process frames。
- 不可用 114 分类：shell 22（抽屉 5、主机 3、onboarding 14）；session 11（chat 7、detail 4）+ 失败 2；settings 45（Android/鸿蒙 21、外观 3、模型 3、引擎参数 2、系统操作/权限 2、关于 3、远程 Agent 11）；features 21（平台 1、插件 8、论坛 2、DS Bot 10）；other 15（workshop 1、酒馆 8、companion 1、share 1、share_code 1、star 1、root 1、launch 1）。

## 2. 读数与完整性

- **328 条已测读数**：build p50 中位 0.65ms（最大 6.74ms）、raster p50 中位 9.27ms（最大 32.03ms）、interval p50 中位 11.18ms（最大 32.18ms）、jank 中位 54.18%（≥90% 49 条、100% 30 条）；瓶颈在 raster 线程，中位已接近 90Hz 11.11ms 预算。

| 分组 | 已测行 | frames 范围 | build 中位/最大 | raster 中位/最大 | interval 中位/最大 | jank 中位 | ≥90% | 100% |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| shell | 46 | 117–464 | 0.67 / 3.30 | 8.50 / 25.14 | 11.14 / 25.20 | 52.98 | 5 | 3 |
| session | 65 | 114–284 | 0.69 / 3.61 | 9.96 / 27.86 | 11.24 / 28.04 | 55.92 | 24 | 18 |
| settings | 86 | 97–291 | 0.63 / 6.74 | 9.20 / 32.03 | 11.17 / 32.18 | 53.39 | 5 | 3 |
| features | 58 | 124–283 | 0.63 / 1.83 | 9.71 / 19.11 | 11.20 / 19.16 | 54.60 | 5 | 1 |
| other | 73 | 121–290 | 0.68 / 4.18 | 9.30 / 24.64 | 11.19 / 24.86 | 54.55 | 10 | 5 |
| **合计** | **328** | **97–464** | **0.65 / 6.74** | **9.27 / 32.03** | **11.18 / 32.18** | **54.18** | **49** | **30** |

- 最差 raster_p50：settings/appearance/02 32.03、session/detail/10 27.86、shell/drawer/15 25.14、other/workshop/07 24.64、features/hive/04 19.11；最差 build_p50：settings/models/03 6.74、other/replay/01 4.18、session/chat/32 3.61。
- 6 条不可用带帧行（不计入上表）：settings/appearance/07 283 帧 2.61/9.16/11.12/51.42%、appearance/11 282 帧 3.15/9.49/11.11/50.18%、remote/13 280 帧 0.58/9.39/11.22/58.06%，shell/drawer/19 210 帧 3.01/14.26/14.29/100%、drawer/26 227 帧 0.97/12.27/12.34/98.67%，other/launch/01 283 帧 4.01/8.48/11.08/47.52%。
- 逐帧自检：334 条 frames>0 行全部通过 per_frame.length == frames、frame_interval.intervals.length == frames-1、frame_gen_n == frames；checklist 与 frames JSON 读数不一致 0；110 条 0 帧占位 frames JSON 为空；边界帧差 1 共 108 行（105 已测 + 3 不可用）、build_pair_missing 31 行（均已测）；备注未标的 7+3 行由 verify 输出 WARN。
- **Hypium 采集**：30 份 stability.json 7 类故障全 0；30 份 detect_result.json 共 3745 条；context*.json 3210 个（context-<id>.json 2250 + context.json 960；shell 320、session 1279、settings 1077、features 534）；视频类检测器因缺 perfmonitor.so 不可用，逐帧用 .sys.db 口径（submit_view_ms=null）。
- **raw 计数**：screenshots 806、layouts 1336、frames .json/.jsonl 1322/1322、logs 39、hypium-collect 58 目录（31 批 + 27 归档）、stability 30、detect_result 30/3745、context 3210；frames summary 6 文件共 1108 行（shell-summary 48 + fix1-summary 24 + session-summary 78 + settings-summary 768 + features-summary 91 + other-summary 99）；其中 768 与 190（features 91 + other 99）、72（shell 48 + fix1 24）均已与 checklist/raw 对齐。
- **模型/发送合规**：r2/s09 合规发送 1 条（发送前切 Magpie「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度极少，capsule 证据 `raw/shell/layouts/shell-drawer-19-capsule.jpg/json`；本轮 2 分 16 秒·5 步·1.96M tokens）；r3 发送前 capsule 为 Magpie 1017+极少（`raw/features/layouts/process-r3-capsule.jpg/json`，action 65，19:53:58，早于 hive/02 建群提交 action 90 19:59:45；发送后 20:11:16 复采 `process-r3-capsule2.jpg/json`，action 118 同为该值），hive/02 建群时房间首条消息「hi」已提交并触发失败回合（0.1 秒、0 token，未新增有效模型轮次）；r1/r3 其余/r4/r5/r5b/r5c/r6 零发送、零模型调用；当前会话模型为 Magpie 1017+极少（r2 切换后未改回）；r4 仅 hdc 推送 4 份导入示例文件并测后删除；r5/r5b 停引擎/点登录/恢复自动启动（账号保持已登录）；r5c 安装媒体插件后卸载，remote/19 只读查看未建渠道；测后回原会话·SSH，权限完全权限；r5c 卸载媒体插件后主机仍保留 r1 保存的「火山方舟 · 图片」服务配置（无 API Key，cordis.patch.yml dsh-media 块）；遗留未清理：r3 hive/02 生成的 host 会话「新对话」、r3 /login 的 OpenCode 历史会话「New session - 2026-12-30T11:35:41.234Z」、r4 偏差一度落到含既有草稿的「新对话」（附件 dsh-go-guide-settings.md + 文本「关于 DSH Go App：外观888…」，未发送、未改动）。

## 3. 用户视频

- 视频 A `03d7…mp4`（7.637s，16:13）：静态聊天页 → 约 1.5s 切入语音通话页（约 2.0s 按钮出现、约 2.3s 完整显示，「麦克风被占用或打不开」）→ 约 4.3s 返回同一静态聊天页；对应 `session/chat/03`（已测：action 1，204 帧，raster 5.66ms / interval 11.28ms / jank 56.16%；本轮麦克风可用未复现红字提示）；视频 A 未展示滚动，不映射 `session/chat/05`（独立实测 action 23，222 帧，raster 18.90ms / interval 18.96ms / jank 100%；s02 滚动批次仅 action 23 提取规范 frames）。
- 视频 B `9ef0…mp4`（8.746s，19:18）：设置→账号页「正在启动引擎 随后打开登录页」加载态约 6s（5.5s 仍加载）→ 约 6.0s 出现账号页（通用「已登录」/余额「—」）→ 约 8.5s 补全账号信息（薄荷冰水 189******13、余额 ¥0.00、API Key 未设置、退出登录）。对应 `settings/page/41`（已测，action 265，259 帧，raster 7.04ms / interval 11.33ms / jank 60.08%）与 `settings/hub/extra-01`（action 24，250 帧，7.59/11.41ms/59.84%）；**视频 B 实际不是设置页滚动**。补测 B r5/r5b 已复现并测量加载态：8 条 `process-videoB-*`（enter-account 271 帧 0.59/9.69/11.24/57.78%、starting-engine 247 帧 0.89/8.51/11.16/54.07%、engine-stop-confirm 271 帧、account-stopped 260 帧、account-signedout 269 帧、login-click 242 帧 0.83/8.57/11.22/54.36% interval_max 169.69ms、autostart-restore 270 帧、return-chat 237 帧 0.64/12.61/12.67/98.31%），归档 archive-r5-videob/archive-r5b-videob；结论：加载态已测，不存在「视频 B 加载态未测」的未覆盖项；仅未点「取消登录」、未捕获「马上打开 DeepSeek 登录页」文案变化。
- 设置页滚动由 settings 110 条滚动/流程级逐帧覆盖（frames 中位 376、raster 中位 8.73ms、interval 中位 11.11ms、jank 中位 49.53%）；6 条旧滚动 frames 不可恢复。

## 4. 与旧基线对比

- 旧基线（reports/perf/baseline.md、reports/perf-opt/round2-verification.md）为固定 4 场景 × 3 次中位（hitrace）；本轮为逐页面/逐按钮单动作 .sys.db 逐帧，采集通道、手势与设备状态不同，不做数值回归判定。
- 方向性观察：会话滚动 session/chat/05 interval 18.96ms / jank 100% 高于 round2 中位 14.70ms / 93.57%、低于修复前 20.01ms / 100%；设置页滚动中位 11.11ms / jank 49.53% 好于会话滚动与抽屉打开。

## 5. 未测、失败与未解决项

- **未测 0**；**失败 2**：session/chat/45（顶栏定时钟胶囊未出现，已实测三条创建路径并保留源码/布局证据；测后任务已删）、session/chat/46（自动化任务详情 sheet 因 chat/45 不可达）；**不可用 114** 分类见 §1 与 baseline-report §5.3；均附依据，不宣称全部按钮已测完。
- **补测 B 后已解决的原未覆盖项**：视频 B 加载态（r5/r5b 已测）、酒馆/工坊/分享 23 行（r4 已测）、settings page/06 与 media/01/02（r1 已测）、shell drawer/15、24（r2 已测；drawer/22 补测）、features schedules/01、jobs/01、hive/02/05/06（r3 已测）、settings remote/14、19（r3 已测）。
- **仍不可用/未复采**：settings remote/13（Antigravity 未登录无法进入 AgentInstructionFilePage，带 280 帧尝试）、appearance/07、11（选图后未写入，带 283/282 帧）、other/launch/01（同，带 283 帧）、shell/drawer/19、26（带 210/227 帧）、其余 108 条 0 帧不可用；2 条失败。
- **残余未点控件（未改判状态）**：r5c media/01 删除服务/卸载等破坏性项（仅测后卸载恢复）；remote/19「添加渠道」需外部 Key、「重试」无失败态；会调模型的按钮全部未点——schedules/01「立即运行」、hive/06「请它看看」、catalog/15「在对话里请 AI 组建团队」、tavern 发送/试玩/让 AI 改/帮我写/接着写/重新生成等（r4 酒馆无模型渠道，输入框禁用）：spec §6 允许对未做控件列出原因、spec 只要求发送前切 Magpie「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度极少后可测；r2 已切到该模型并完成 1 次合规发送（1.96M tokens），本节点为控制 token 花费选择不点，不宣称这些按钮已测；影响：这些按钮点击后的行为与帧读数未覆盖，相关行仅按页面/按钮级已测记录；tavern/24 另存为新的、tavern/39 加值/关闭、tavern/42 格式/带图片、workshop/04 关闭、share_code/04 取消等；hive/02 测试群聊已删除未重建；视频 B 未点取消登录、未捕获「马上打开 DeepSeek 登录页」文案；session D2 残余（MermaidPreviewPage、DshAppPage、LineageSheet、AgentHistorySheet、ChangeDiffPage、OutputPage、ApprovalCard 允许本次/本对话都允许、chat/18 去充值外链、detail/18 其他应用打开/保存、chat/19 工作区内修改、chat/42/43 系统操作开关）。
- **数据限制**：settings 源库 41 匹配/48 不一致/0 缺失（4 条旧 trace 无备份：page/34、36、37、39；旧归档在 output/archive-settings-* 与 raw/settings/hypium-collect/archive-*）；features/other 132 条有帧行 31 匹配/66 不一致/35 缺失（旧 103 行中 1 匹配 + 102 失效，r3/r4 新增 29 行与 catalog/15 匹配；旧原始 trace 在 archive-features-s01、archive-other-s01..s04、archive-other-fix1 可复算；tavern/23 主源被覆盖但 r4 补充件匹配）；shell 48/48、session 65/65 匹配；边界/bpair 备注未标 7+3 行（verify WARN）；features-s01 context 0/88、detect 24；视频检测器不可用。

## 6. 复核与验证

- 当前权威复核脚本：`python3 .superworker/nodes/9a623b90-edee-41c7-9a80-573b0d0efe6b/temp/verify-final.py`；输出保存 `temp/verify-final-output.txt`。
- 本次运行结果：**RESULT OK（0 ERROR）**，5 条 WARN 均为已说明的历史遗留（边界/bpair 备注未标 7+3；settings/features/other 源库路径旧 output 覆盖不一致/缺失）；校验通过项：inventory 448 / 排除 4 / checklist 444 唯一对应且 CSV/MD 一致；状态计数 328/114/2/0 与分组计数一致；证据缺失 0；checklist 与 frames JSON 读数不一致 0；per_frame/intervals/frame_gen_n 全部一致；边界差 1 = 108、bpair = 31；summary 1108 行覆盖与读数 0 缺失/0 不一致；raw 计数 806/1336/1322/39/58/3210/30/3745；报告关键数字字符串与实算一致。
- 历史复核：4a621fd9 的 `temp/verify-final.py`（Fix-2 时点：session 65/65 可复算、context 2671 等）为历史记录；本节点 r1~r5 的 verify 脚本与输出见各轮 temp；数字以本报告与 verify-final-output.txt 为准。

## 7. 产物与改动清单

- 报告：`baseline-report.md`、`summary-report.md`、`settings-report.md`、`shell-report.md`、`features-report.md`（均更新到 2026-12-30 最新现状；三份分组报告保留既有 §11~§15 详细节）。
- raw：`raw/settings/frames/settings-media-01.frames.json/.jsonl` 与 `settings-remote-19.frames.json/.jsonl` 从归档库重建；新增 `settings-media-01-reenter.*`、`settings-remote-19-reenter.*`；`settings-summary.json` 765→768（补 remote-13 与 reenter 2 行）。
- 本节点 temp：`verify-final.py`、`verify-final-output.txt`、`exec-r6-consolidate.md`；节点报告 `.superworker/nodes/9a623b90-edee-41c7-9a80-573b0d0efe6b/report.md`。

## 8. 与 spec 的偏差与已知限制

- 本节点仅文档/校验：未操作设备、未改源码/测试/夹具/系统设置、未 git commit/push；未改 intention.md、spec.md、review-*.md。
- 补测 B r1~r5c 设备副作用见 baseline-report §5.4（r2 合规发送 1 次 1.96M tokens 并切 Magpie「V4.1 Flash 1017 · 商汤小浣熊」+ 极少，当前会话模型保持该值；r3 hive/02 房间首条消息已提交但回合 0.1 秒失败 0 token；其余轮次零发送/零模型调用；r4 hdc 推送文件已删；r5/r5b 引擎停启与自动启动恢复、账号保持已登录；r5c 媒体插件卸载（主机仍保留 r1 保存的「火山方舟 · 图片」服务配置，无 API Key，cordis.patch.yml dsh-media 块）、remote/19 只读查看未建渠道；原会话·SSH·完全权限恢复；遗留未清理：r3 hive/02 生成的 host 会话「新对话」、r3 /login 的 OpenCode 历史会话「New session - 2026-12-30T11:35:41.234Z」、r4 偏差一度落到含既有草稿的「新对话」（附件 dsh-go-guide-settings.md + 文本「关于 DSH Go App：外观888…」，未发送、未改动））。
- r5c 覆盖主 frames 的修复已在 §2.1/§8 如实记录（原 r5c 报告写 settings-summary 765 为时点数字，现为 768；r5c 的 action 21/59 以 `*-reenter` 补充件保留）。
- 已知限制：历史 output/<id> 覆盖导致 settings/features/other 多条源路径 sha 不一致或缺失（归档可复核）；边界/bpair 备注未标 7+3 行；视频 B 取消登录/文案变化未复采；session D 项原模型「Deveco/DeepSeek V4.1 Flash 1017」无法精确还原；features-s01 context 0/88、detect 24。
- 报告数字口径：p50 中位采用 Decimal half-up 保留 2 位；与既有 verify 脚本 0.005 容差一致；raw 读数未改（仅重建 2 对主 frames 恢复原值）。

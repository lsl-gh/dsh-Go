# features + other 分组基线报告（Hypium 逐帧）

- 日期：2026-12-29（r3/r4/r5c 补测与 r6 统一口径更新至 2026-12-30）（features 批 11:20~15:00 +08；other 批 15:04~16:12 +08；fix-1 补测 other/tavern/19 16:47~16:52 +08）
- 设备：nova 14 Ultra（hdc 192.168.1.130:5555，90Hz）；应用 ccchimneyyy.dsh.go（SSH 主机已连接）
- 范围：page-inventory §4 features 分组 83 行中可测 79 行（排除 4 行：features/plugin-panel/01、features/plugin-canvas/01、features/plugins/20、features/plugins/21）；§5 other 分组全部 88 行（workshop 8、tavern 44、companion 16、update 1、share 7、share_code 4、whale_island 2、star 1、root 1、replay 1、launch 2、risk 1）；合计 167 行
- 采集方式：全部经 Hypium MCP（tools/mcp-hub，0~1000 归一化坐标）；每个已测行 1 个采集窗口（start_data_collect→动作→stop_data_collect→generate_report），逐帧由 `reports/hypium-baseline/tools/frame-metrics.mjs` 从 `<action_id>.sys.db` 复算
- 原始 features/other 批次（2026-12-29~30，含 fix-1）零发送消息、零耗 token 操作、零不可逆操作（未点安装/卸载/删除/保存/创建/立即运行/开始拉群/开启团队/登录/发帖/退出登录/清数据/导入/投稿/撤回/回到旧版；开关均未切换；仅 companion 对话方式临时切 轻量 后已恢复 完整；fix-1 误触「启动时进入」后立即恢复 工作）；补测 B r3 仅 hive/02 建群「开始」提交房间首条消息 hi（回合 0.1 秒因 deepseek-official 无 API key 失败、0 token），团队模式开启后已关闭、测试定时任务/测试群已删除恢复；r4 酒馆临时角色/群聊/草稿/主题/分享链接等测后全部删除恢复空态；r5c 仅按钮级（团队模式开启后已关闭；未点「请它看看」「在对话里请 AI 组建团队」），无耗 token 操作

## 1. 覆盖统计

| 状态 | features | other | 合计 | 占比 |
|---|---:|---:|---:|---:|
| 已测 | 58 | 73 | 131 | 78.4% |
| 不可用 | 21 | 15 | 36 | 21.6% |
| 失败 | 0 | 0 | 0 | 0% |
| 未测 | 0 | 0 | 0 | 0% |
| 合计 | 79 | 88 | 167 | 100% |

- features 分组分布（已测/不可用/未测）：catalog 29（28/1/0，catalog/27 手机操控 Android 专有）；plugins 20（12/8/0）；community/01（1/0/0）；artifacts/01（1/0/0，A 项改判已测，交叉引用 session/chat/09 现行 C1 证据 action 38/246 帧）；jobs/01（1/0/0，r3 改判）；schedules 3（3/0/0，r3 改判）；hive 6（6/0/0，r3 改判 hive/02/05/06）；forum 7（5/2/0）；bots 11（1/10/0）。
- other 分组分布（已测/不可用）：workshop 8（7/1）；tavern 44（36/8）；companion 16（15/1）；update 1（1/0）；share 7（6/1）；share_code 4（3/1）；whale_island 2（2/0）；star 1（0/1）；root 1（0/1）；replay 1（1/0）；launch 2（1/1）；risk 1（1/0）；合计 已测 73 / 不可用 15（r4 前 50/38，见 §11）。
- 已测 131 行均有 ≥1 条在采集窗口内的动作 trace、screenshot、layout、操作记录、frames 文件；r3 改判 features/schedules/01、jobs/01、hive/02、hive/05、hive/06（5 行）并补 catalog/15 按钮级 frames；r4 改判 other 23 行（tavern 02/04/05/07/08/24/25/26/29/30/31/34/35/36/37/38/39/40/42/43/44、workshop/04、share_code/04）并补 tavern/23 证据；r5c 新增 14 条 features 按钮级 frames（catalog/15 8 + hive/06 6）。
- 不可用 36 行：features 21 行全部 frames=0 占位（逐条附 screenshot/layout 与源码依据）；other 15 行中 launch/01 带实际逐帧 283 帧（补测 B r1），其余 14 行 frames=0 占位（workshop/05、tavern/11/35、star/01、root/01 等旧尝试 action 仍按占位并在备注注明）。
- 节点级汇总：`features-summary.json` 91 行 = 58 条 checklist 有帧行 + 33 条补充/按钮级；`other-summary.json` 99 行 = 74 条 checklist 有帧行（73 已测 + launch/01）+ 25 条补充/按钮级；合计 190 行；`raw/features/frames` 238 对 = 167 条 checklist 行（132 有帧 + 35 占位）+ 71 条补充/按钮级 frames。

## 2. 关键读数（131 条已测：features 58 + other 73，90Hz 预算 11.11ms）

| 分组 | 已测行 | frames 范围 | build 中位/最大 (ms) | raster 中位/最大 (ms) | interval 中位/最大 (ms) | jank 中位 (%) | ≥90% | 100% |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| features | 58 | 124–283 | 0.63 / 1.83 | 9.71 / 19.11 | 11.20 / 19.16 | 54.60 | 5 | 1 |
| other | 73 | 121–290 | 0.68 / 4.18 | 9.30 / 24.64 | 11.19 / 24.86 | 54.55 | 10 | 5 |

- features 最差条目：hive/04（raster 19.11 / interval 19.16 / jank 100%，HiveMemberConfigSheet 弹出）、catalog/10（raster 17.42 / interval 17.48 / jank 98.34）、catalog/17（raster 17.36 / interval 17.43 / jank 97.80）、plugins/11（raster 15.18 / interval 15.27 / jank 98.48）、plugins/02（raster 12.55 / jank 97.05）；build 最高 schedules/01 1.83ms。
- other 最差条目：workshop/07（raster 24.64 / interval 24.86 / jank 100%）、workshop/08（raster 20.91）、risk/01（raster 18.35）、share/05（raster 17.25）、share_code/02（raster 16.83）；build 最高 replay/01 4.18ms。
- 逐帧自检：132 条有帧行（58 features + 73 other + launch/01）全部 0 违规（per_frame.length==frames、intervals==frames−1、frame_gen_n==frames、|begin_frame_n−pipeline_full_n−frames|≤1）；35 条 0 帧占位为空；边界差 1：features 20 行、other 29 行（28 已测 + launch/01）；build_pair_missing：features 5 行、other 7 行；其中 features 20 行边界与 5 行 bpair 全部已在 checklist 备注；other 29 行边界中 25 行已标（未标 4：tavern/08、23、35、38），7 行 bpair 全部已标；其余未标项见 baseline §2.2/verify WARN（shell 2 边界 + 2 bpair、session 1 边界 + 1 bpair）。
- 历史 §8.2 的 features 53 条 / other 50 条分位数表为 r3/r4 前快照，保留供追溯；最新读数以上表与 `raw/features/checklist-features.csv` 为准。

## 3. 失败 / 不可用 / 未测摘要

- 失败：0；未测（0）：无。A 项改判：features/artifacts/01 ArtifactPreviewPage 原记未测，现改判已测并交叉引用 session/chat/09（现行 C1 action 38，246 帧）、session/chat/15（action 193，260 帧）、session/detail/17（action 82，278 帧）；本行复用 session/chat/09 现行 screenshot/layout/逐帧，source 指向 archive-session-c1/c17-codecopy/38/38.sys.db，sha 一致。
- 不可用 36 条（features 21 + other 15）：
  - features/catalog/27 手机操控（平台不可达 1，Android 专有，鸿蒙显示「系统操作」）。
  - features/plugins 8（04、14、15、16、17、18、19、22：无内置插件面板入口/条件未满足/Cordis 空态/需第三方插件触发等，依据见 checklist 备注）。
  - features/forum 2（02、04：「没能连上论坛」且未登录）。
  - features/bots 10（02~11：DS Bot 手机端暂不支持安装，BotChatPage/BotDetailsPage/BotRecordPage/NewBotPage/RoomChatPage/RoomDetailsPage/NewRoomSheet/RoomRelayLimitSheet/WorkingFolderSheet/RoomFullTextSheet 无入口，依据 features-bots-01.jpg/.json）。
  - other 15：workshop 1（05 空态/未登录）、tavern 8（09、11、13、14、17、18、27、41：资源库文件导入在系统文件选择器返回后未能导入、后台记录入口需卡状态）、companion 1（04 通知仅 Android）、share 1（06 dshgo://share 深链未被处理）、share_code 1（03 需外部链接/无已安装工坊作品）、star 1（01 提示未触发）、root 1（01 仅 Android）、launch 1（01 同外观/选图未写入，带实际逐帧 283）。
- 补测 B 已解决的原未覆盖项：features/schedules/01、jobs/01、hive/02/05/06（r3 改判已测）；other 23 行（r4 改判已测）；other/launch/01 仍不可用但带实际帧。注：features/plugins/09 McpServerAdvancedPage 可进入但页面显示「引擎没有接受这个值」+重试（如实记已测结果）；features/forum/07 点「发帖」被登录 sheet 拦截（未登录）。

> 说明：§8 及以下为各轮历史日志（含 r3/r4/r5c 细节与旧时点数字），最新计数与读数以顶部 §1~§3 与最新 checklist 为准。

## 4. 模型确认与发送流程

- 原始 features/other 批次（2026-12-29 11:20~16:12 + fix-1 16:47~16:52）全程零发送：未向任何会话/Bot/群/论坛/计划任务发送或提交内容；未触发任何模型调用；未点「立即运行」「开启团队模式」「开始（拉群）」「安装/卸载/删除/保存/创建/登录/发帖/回复/点赞」。
- 原始批次未点任何耗 token 控件，因此当时未按 protocol §5 切换模型；为留证在聊天页聚焦输入框记录模型胶囊语义：`模型：V4.1 Flash · WorkBuddy，思考深度最高`（91-model-capsule.jpg/.json；与 protocol 要求的发送前目标「V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」不同，但原始批次无发送故未切换，输入框仅聚焦未输入/未发送，随后 go_back 收起键盘）。
- 补测 B 模型/发送：r2/s09 已按 protocol §5 切到 Magpie「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度极少并合规发送 1 条（1.96M tokens，详见 shell-report §4）；r3 发送前 capsule 回读为该值（`raw/features/layouts/process-r3-capsule.jpg/json`，action 65，19:53:58，早于 hive/02 建群提交 action 90 19:59:45；发送后 20:11:16 复采 `process-r3-capsule2.jpg/json`，action 118 同为该值）；r3 hive/02 建群时房间首条消息「hi」已随「开始」提交并触发回合，0.1 秒因 deepseek-official 无 API key 失败（0 token，未新增有效模型轮次），其余 r3/r4/r5c 动作零发送；当前会话模型为 Magpie「V4.1 Flash 1017 · 商汤小浣熊」+ 极少（r2 切换后未改回）。
- 模型/思考设置未做任何修改（无切换前/后截图需求；r2 的模型切换见 shell-report §4）。

## 5. 设备恢复证据

- 开始：设备在桌面 → start_app 启动 ccchimneyyy.dsh.go（02-app-launched.jpg/json），当时会话为「Independent review of split evaluation」→ 抽屉选回「排查 Magpie 缓存命中率与会话路由」并确认 SSH·已连接、drawer 关闭（05-original-chat.jpg/json，11:21）。
- 外部变化记录：约 14:17 起设备上当前会话被外部切换为「清理一下磁盘空间，这两天少」（SSH·已连接；14:17 后采集的聊天页 layout 91/92/93/94/95/97/98/99 均为该会话，节点起点会话「排查 Magpie 缓存命中率与会话路由」不再作为当前会话；期间设备上也出现「磁盘已清理完毕…约 23GB」的新会话内容），非本批操作所致（本批只做导航/查看）。本批后续测量在「清理一下磁盘空间」会话下继续；节点未删除/改动任何会话。证据限制：14:17 之后未采集抽屉会话列表或搜索结果的截图/layout，无法佐证原会话是否仍在列表；原会话已被外部切换，节点未改动会话，无法恢复原会话。
- 结束（14:54~14:59）：已回到当前聊天页（外部切换后的会话「清理一下磁盘空间，这两天少」）、drawer 关闭、键盘收起（92-final-chat.jpg/json；get_current_app=ccchimneyyy.dsh.go；91-model-capsule.jpg/json 为聚焦态证据）；模型/思考未改动。
- 设备未改系统设置/App 配置；无安装/卸载/登录/清数据；未使用 hdc 点击/滑动（仅用 hdc 诊断设备连接与恢复 hdc 目标）。

## 6. 采集归档与数据完整性

- 共享 output 目录：采集前把 settings 批次遗留的 387 个 action 目录整体移入 `output/_hold-pre-features/`，结束后原样回填 `output/1..387`（已核对 387 个目录在位）；本批 93 个动作目录中 88 个有 `.sys.db`（空目录 451/483/544/547/705 未被 checklist 引用），归档在 `/home/lsl/.local/share/hypium-mcp/output/archive-features-s01/<id>/<id>.sys.db`（约 1.8GB；.sys 原始文件在复算后删除以省空间，帧数据已由 frames.json 固化；frames.json 中 source.db_path 仍写原 `output/<id>/<id>.sys.db`，实际文件位于 archive-features-s01）。未删除他人产物。
- 归档库 sha 例外（features/catalog/01，action 12）：frames.json 的 `source.db_sha256` 为原库 sha `4a8f7626…`，归档 `archive-features-s01/12/12.sys.db` 实际 sha256 为 `3e0dbea9…`（与 trace-sizes.txt 一致），属重新预处理版本；用 frame-metrics.mjs 对归档 12.sys.db 复算，frames=242、frame_gen_n=242、duration_s=3.08 及 build/raster/interval/jank 读数与 per_frame 均与 frames.json 完全一致（该行 frames.json 的 note 已同步注明；其余 101 条已测行 source.db_sha256 与 features/other 归档库一致；第 103 条 features/artifacts/01 复用 session/chat/09 现行证据，frames.json source 指向 archive-session-c1/c17-codecopy/38/38.sys.db 且 sha 一致）。
- hypium-collect：`raw/features/hypium-collect/features-s01/`（stability.json 7 项全 0、detect_result.json、trace-sizes.txt：88 个 .sys.db 的字节数与 sha256，88 条）；context-*.json 0/88 未保留（清理时随 action 目录删除，动作明细见 checklist 操作记录与归档日志）；detect_result.json 仅 24 条（23 个动作目录 + 根对象，属最后一次 generate_report 窗口），其余 65 个归档动作无 detect 条目。trace/frames 数据与日志完整、stability 7 项全 0；后续批次在清理 action 目录前先归档 context/detect_result（本批不删后补）。
- logs：`raw/features/logs/hypium_mcp_20261229_111147.log`、`hypium_mcp_20261229_111815.log`（4.0MB，含全部动作/采集日志）与 `features-s01-logs-manifest.txt`（源路径+大小+sha256）。
- 采集过程：action_id 12→928（含导航/探索/失败重试动作）；53 个主逐帧动作全部在各自 start_data_collect→stop_data_collect 窗口内产生 trace 并 generate_report；多次因 MCP 客户端 schema 报错（v3Schema.safeParse）与页面滑动惯性/半宽卡片坐标问题修正后重采，失败动作目录已清理。
- 自检（`node .superworker/nodes/8275d9cd-faab-41ce-be2f-bb16e0da5c5d/temp/selfcheck-features.mjs`，已更新为最终 167 行态，与 selfcheck-other.mjs 同门禁）：rows=167、cols=18、header 与模板一致、inventory features 83 行排除 4 行后 expected=79、inventory other 88、missing=0、extra=0、measured=103（features 53 + other 50）、unavailable=64（26 + 38）、untested=0（A 项改判后）、missing_files=0、read_mismatch=0、frame_violations=0、ok=true。

## 7. 产物清单

- `raw/features/checklist-features.csv`（167 行数据 + 表头，18 列与 raw/checklist-template.csv 一致；features 79 + other 88，other 部分见 §8）与 `raw/features/checklist-features.md`
- `raw/features/screenshots/`（246 张 jpg = features-* 99 + other-* 128 + 流程/过程级 19：01/02/03/04/05/06/91/92、93~99、r3/r4/r5c process-* 等；features 区原 96 张明细与 other 追加见 §8.7、§11）
- `raw/features/layouts/`（262 份对应 json）
- `raw/features/frames/`（238 对 .frames.json/.jsonl = 167 条 checklist 行（132 有帧 + 35 占位）+ 71 条补充/按钮级，含 r5c catalog-15-*/hive-06-* 14 对与 process-r3-capsule* 2 对；`features-summary.json` 91 行 + `other-summary.json` 99 行）
- `raw/features/hypium-collect/`（9 批：features-s01、other-s01~s04、other-fix1、s11/s12/s13-* + 11 归档：archive-other-r4-s01~s07（s05/s06 目录名 archive-other-r4-other-r4-s05/s06）、archive-r5c-buttons、archive-s11/s12/s13-*；features-s01 仅含 stability.json/detect_result.json/trace-sizes.txt，other-s01~s04/other-fix1/s11~s13 含 context-*.json 等，.sys.db 在 output/archive-features-s01、archive-other-s01..s04、archive-other-fix1 与 raw 内归档目录）
- `raw/features/logs/`（hypium 日志与 manifest：features-s01、other、s11/s12/s13；fix-1 日志见 §8.6）
- `features-report.md`（本文件）

## 8. other 分组（88 行，2026-12-29 15:04~16:12；fix-1 补测 16:47~16:52）

### 8.1 覆盖与逐项结果

- 88 行全部有记录：已测 50、不可用 38、失败 0、未测 0；逐项见 `raw/features/checklist-features.csv`（追加在 features 79 行之后，合计 167 行数据 + 表头，18 列与模板一致）与 `checklist-features.md`。
- 已测 50 行：workshop 01/02/03/06/07/08；tavern 01/03/06/10/12/15/16/19/20/21/22/23/28/32/33；companion 01/02/03/05/06/07/08/09/10/11/12/13/14/15/16；update/01；share 01/02/03/04/05/07；share_code 01/02；whale_island 01/02；replay/01；launch/02；risk/01。
- 关键页面实测要点：
  - workshop：入口 设置→外观→主题→主题创意工坊（另 外观→宠物→创意工坊）；创意工坊首页从线上拉取作品列表（4 个主题包可见），投稿页/举报页在未登录 GitHub 时先显示身份确认（workshop_disclosure），身份确认 sheet、主题临时预览、作品详情 sheet 均可打开；已安装 tab 与我的投稿 tab 为空态/未登录确认页。
  - tavern：☰→切换模式→酒馆进入；设备上无任何角色卡/世界书/预设/正则/脚本/玩法包/草稿/对话数据（书架/对话 tab 空态，新建群聊置灰），因此 15 条已测行为 tavern/01 酒馆首页、03 酒馆设置页、06 世界书列表、10 预设列表、12 正则列表、15 脚本库、16 玩法包列表、19 玩法包绑定（fix-1 补测 TavernPackBindingsPage「全局启用」绑定页：酒馆首页→资源库→玩法包→点「全局启用」(500,268) 进入，显示标题「全局启用」、副标题「改完点保存才生效；先预览可以看组合结果」、「添加玩法包」行、空绑定列表与置灰的保存按钮，action 8 / 264 帧）、20 默认人设列表、21 编辑人设、22 快速回复、23 草稿列表、28 用量统计、32 渠道列表、33 编辑渠道；对话 tab 空态不是独立 inventory 行，仅作 tavern/35 父页证据（other-tavern-35.jpg/.json）；其余 29 个子页/详情页不可用；未导入/新建任何数据，未点「添加玩法包」/保存。
  - companion：☰→鲸鱼娘进入；16 行中 15 行可测（主页面、她的设定/声音/记忆/交代/门廊、适配/小屋外观/蜂巢/绑定/她的模型/别的模型/默认找谁帮忙/改个叫法/记忆检索）；对话方式临时切「轻量」后打开「她的模型（她的心思）」与「别的模型」，已恢复「完整」（other-companion-mode-light-before / other-companion-mode-restored）；通知入口为 Android 专有（鸿蒙不显示）。
  - share：回复操作栏分享 icon 打开分享面板（2 条消息 · 127 次工具调用 · 密钥已隐藏）；链接/文件/图片页、消息选择器可进入，文件页与链接页可打开 ReplayPage 预览（不点生成链接/保存/分享）；分享插件 sheet 的二维码（本地 inline 分享码）打开 ShareQrPage。
  - share_code：全部功能→社区与分享→分享配置（ProfileShareSheet）与插件市场→护肤知识库详情→分享插件（PluginShareSheet）可测；_WorkshopSetupShareSheet 入口在已安装工坊作品（WorkshopInstalledSheet「分享桌搭」，workshop_installed.dart:182），当前无已安装工坊作品（other-workshop-04 空态）；ShareImportSheet/ShareContentSheet 需外部 dshgo://share 链接或 .dshgo 文件。
  - update/whale_island/risk：关于→检查更新 弹出 UpdateSheet（发现新版本 DSH 2.3.3，鸿蒙版不能在应用内更新）；设置顶部鲸屿卡片→鲸屿舞台→卡片→鲸屿海报；蜂巢→拉一个群→DSH 的权限→跳过权限 触发 RiskNoticeSheet（关闭取消，权限保持每次询问）。
  - launch/02 启动画面预览页：页面 4.8s 自动关闭，点击动作在采集窗口内，截图/layout 在动作执行期间并发抓取（action 12，278 帧）。
  - replay/01：ShareLinkPage→预览 打开 ReplayPage(preview:true)，显示 全文/暂停/倍速/进度（无「接着聊」）。

### 8.2 关键读数（other 50 条实测，90Hz 预算 11.11ms）

| 指标 | min | p25 | p50 | p75 | max |
|---|---|---|---|---|---|
| frames/动作 | 121 | 239 | 265 | 270.75 | 284 |
| build_p50_ms | 0.56 | 0.62 | 0.76 | 1.03 | 4.18 |
| raster_p50_ms | 3.95 | 7.66 | 9.56 | 11.69 | 24.64 |
| interval_p50_ms | 11.06 | 11.14 | 11.21 | 12.02 | 24.86 |
| jank_pct | 41.94 | 51.78 | 54.72 | 80.77 | 100.00 |

- 分位数口径同 §2（线性插值，numpy.percentile 默认，对 50 条已测行的 checklist 读数计算，`%.2f` 输出）。
- 最差条目：other/workshop/07（raster 24.64 / interval 24.86 / jank 100，主题预览 sheet 弹出）、other/workshop/08（raster 20.91 / interval 20.96 / jank 100，身份确认 sheet）、other/risk/01（raster 18.35 / interval 18.40 / jank 100，RiskNoticeSheet）、other/share/05（raster 17.25 / interval 17.29 / jank 100，ShareQrPage）、other/share_code/02（raster 16.83 / interval 16.88 / jank 100，PluginShareSheet）；companion 弹层（09 14.77、14 15.88、16 13.74、15 12.91、10 12.53、12 11.97）也偏高。
- 最好条目：other/companion/01（raster 3.95）、other/companion/05（5.89）、other/tavern/01（6.49）、other/companion/03（7.02）。
- build 最高：other/replay/01（4.18ms）、other/launch/02（2.39ms）、other/update/01（2.32ms）、other/whale_island/01（1.72ms）。
- 逐帧自检：50 条实测 0 违规（per_frame.length==frames、intervals.length==frames−1、|begin_frame_n−pipeline_full_n−frames|≤1）；25 条边界差 1（含 fix-1 other/tavern/19 action 8：280−15−264=1）、6 条 build_pair_missing=1（other/workshop/06、other/tavern/10、other/tavern/12、other/tavern/33、other/update/01、other/whale_island/01）均已在 checklist 备注标明。

### 8.3 失败 / 不可用 / 未测摘要（other）

- 失败 0；未测 0；不可用 38：
  - tavern 无数据（29）：02/04/05/09/27/29/30/31/36/37/38/39/42/44（无角色卡/无对话；依据 other-tavern-01 空态）、07/08（无世界书；依据 other-tavern-06）、11/13/14（仅内置默认预设不可点/无正则；依据 other-tavern-10/12 与源码 tavern_presets_page.dart、tavern_regex_page.dart）、17/18/41（无玩法包；依据 other-tavern-16 与源码 tavern_pack_page.dart:47）、24/25/26/40/43（无草稿；依据 other-tavern-23）、34/35（新建群聊置灰，需书架≥2 角色；依据 other-tavern-35 与源码 tavern_home_page.dart）。
  - workshop 04/05：已安装 tab 空态「还没有从工坊装过东西」、我的投稿 tab 未登录确认页（依据 other-workshop-04/05）。
  - companion 04：通知入口仅 Android 显示（鸿蒙不显示；依据 other-companion-04 与源码 companion_page.dart:4348）。
  - share 06、share_code 03：ShareImportSheet/ShareContentSheet 仅由 dshgo://share 链接、App Links 或 .dshgo 文件打开触发，设备无分享链接/文件，应用内无入口（依据 other-share_code-02 与源码 share_code_host.dart:78-101、import_sheet.dart:387）。
  - share_code 04：_WorkshopSetupShareSheet 入口在已安装工坊作品（WorkshopInstalledSheet「分享桌搭」，app/lib/ui/workshop/workshop_installed.dart:182 调用 showWorkshopSetupShareSheet；定义处 app/lib/ui/share_code/profile_share_sheet.dart:31-54），当前无已安装工坊作品（已安装 tab 空态；依据 other-workshop-04）。
  - star 01：关于页「给 DSH Go 点个 star」直接打开浏览器 GitHub（未出现 StarPromptDialog）；StarPromptDialog 由 StarPromptHost 按 DSH_STAR_PROMPT 编译开关+使用时长里程碑自动触发，本会话未出现（依据 other-star-01 浏览器截图与源码 about_page.dart:57、star_prompt_host.dart:25-75；点该行同时把 star prompt 标记为已处理，属本地状态）。
  - root 01：本机引擎页/插件页无 Root 入口，RootSettingsSheet 仅由本地主机 + host-root 插件原生动作触发（依据 other-root-01 与源码 native_taps.dart:1100-1108）。
  - launch 01：启动画面为默认（custom==null），编辑页需先选自定义图片（会修改 App 配置），未选（依据 other-launch-01 与源码 launch_screen_section.dart:97,120）。

### 8.4 模型确认与发送流程（other）

- 全程零发送、零模型调用：未向任何会话/伙伴/酒馆/群聊发送消息，未点 试试示范卡/自己写一个角色/导入/新建/保存/生成链接/保存图片/分享/安装/获取/打开发布页/开启完全权限/让 AI 适配/试听/获取列表/试一下/接着聊/恢复默认/撤回/卸载/删除 等。
- 未点任何耗 token 控件，未切换模型/思考；为留证聚焦输入框记录模型胶囊语义：`模型：V4.1 Flash · WorkBuddy，思考深度最高`（95-model-capsule-restored.jpg/.json），与初始一致，随后 go_back 收起键盘。初始状态见 93-initial-state.jpg/.json。

### 8.5 设备恢复证据（other）

- 开始（15:04~15:05）：get_current_app=ccchimneyyy.dsh.go，当前聊天页（外部切换后的会话）「清理一下磁盘空间，这两天少」（SSH·已连接、drawer 关闭、键盘收起），记录 93-initial-state.jpg/.json；hdc list targets 为空后仅用 `hdc tconn 192.168.1.130:5555` 恢复 hdc 目标（未用 hdc 点击/滑动）。
- 过程外部变化：15:29 左右因抽屉点击偏差进入会话「平台端架构评估与开发规划」；15:30 左右误触离开 DSH Go 到其他 App（格力+）；15:52 通过抽屉搜索「清理一下磁盘空间」重新打开该聊天页（外部切换后的会话；搜索动作见日志 input_text，未单独保留搜索/列表截图或 layout）；期间未发送任何消息。该会话在抽屉列表默认分页不可见，通过 搜索对话 找到。
- 结束（16:12~16:13）：已回到当前聊天页（外部切换后的「清理一下磁盘空间，这两天少」）、drawer 关闭、键盘收起（94-final-state.jpg/.json；get_current_app=ccchimneyyy.dsh.go），模型/思考未改动（95-model-capsule-restored.jpg/.json）；companion 对话方式已恢复「完整」（other-companion-mode-restored.jpg/.json）；risk 提示未确认、酒馆/工坊等均未保存/未切换。注：节点起点会话（11:21「排查 Magpie 缓存命中率与会话路由」）约 14:17 被外部切换，节点未改动会话、无法恢复原会话；14:17 后无抽屉列表/搜索截图或 layout 佐证原会话是否仍在列表（证据限制）。
- fix-1 补测（16:47~16:52）：起始态为当前聊天页（外部切换后的「清理一下磁盘空间，这两天少」）（SSH·已连接、drawer 关闭、键盘收起；fix1-probe 在 temp）；导航 聊天页☰→切换模式→酒馆→资源库→玩法包→全局启用（采集窗口 action 8）。过程中 clickText「酒馆」误命中模式面板「启动时进入」分段（临时变为酒馆），随即点回「工作」并留证 96-fix1-restore-startup.jpg/.json；测后 go_back 返回并 切换模式→工作 回聊天页、关闭抽屉；结束态 97-fix1-final-state.jpg/.json（聊天页、drawer 关闭、键盘收起）、98-fix1-model-capsule-restored.jpg/.json（模型：V4.1 Flash · WorkBuddy，思考深度最高，与初始一致）、99-fix1-final-state-after.jpg/.json（键盘收起；get_current_app=ccchimneyyy.dsh.go）。未改系统设置/App 配置（「启动时进入」已恢复工作）。
- 未改系统设置/App 配置/源码/测试/夹具；未安装/卸载/登录/清数据。

### 8.6 采集归档与数据完整性（other）

- 共享 output 目录：采集前把 settings 批次遗留的 387 个 action 目录移入 `output/_hold-pre-other/`，结束后原样回填 `output/1..387`（已核对 387 个目录在位）；本批 4 个采集窗口：other-s01（action 1..27）、other-s02（28..124）、other-s03（125..168）、other-s04（169..251），共 251 个动作目录；fix-1 补测窗口 other-fix1（action 8，1 个动作目录，1 个 `.sys.db`）；保留的 252 个 `.sys.db` 归档在 `output/archive-other-s01..s04/<id>/<id>.sys.db` 与 `output/archive-other-fix1/8/8.sys.db`（.sys 原始文件在复算后删除以省空间，帧数据已由 frames.json 固化；frames.json 中 source.db_path 仍写原 `output/<id>/<id>.sys.db`）。未删除他人产物。
- hypium-collect：`raw/features/hypium-collect/other-s01..s04/`（各含 stability.json、detect_result.json、trace-sizes.txt 与 context-<id>.json；stability 7 项全部 0）与 `raw/features/hypium-collect/other-fix1/`（context-8.json、stability.json 7 项全 0、detect_result.json 9 条（action 1..8 + 根）、trace-sizes.txt 1 条（action 8））。
- logs：`raw/features/logs/hypium_mcp_20261229_150536.log`、`hypium_mcp_20261229_164532.log`（fix-1，含 16:50:17 click(500,268)/start_data_collect、16:50:24 stop_data_collect、16:50:25 generate_report 与 8.sys.db 预处理）与 `other-logs-manifest.txt`（源路径+大小+sha256）。
- 自检（`node .superworker/nodes/8275d9cd-faab-41ce-be2f-bb16e0da5c5d/temp/selfcheck-other.mjs`）：rows=167、cols=18、header 与模板一致、inventory features 83 排除 4=79、inventory other 88、expected=167、missing=0、extra=0、measured=103（features 53 + other 50）、unavailable=64（26 + 38）、untested=0（A 项改判后）、missing_files=0、read_mismatch=0、frame_violations=0、ok=true。
- 产物：`raw/features/frames/features-summary.json`（53 行 = features 已测 53 条读数）与 `raw/features/frames/other-summary.json`（50 行 = other 已测 50 条读数；含 other/tavern-19 action 8）。两份 summary 统一采用 protocol §8 结构 `{generated_at, note, rows[]}`，每行含 label/action_id/frames/frame_gen_n/duration_s/build_p50_ms/raster_p50_ms/flush_p50_ms/interval_p50_ms/interval_max_ms/jank_pct/avg_fps/begin_frame_n/pipeline_full_n/build_pair_missing/files{json,jsonl}；frames=0 占位行不列入（features 26 不可用、other 38 不可用；A 项改判后未测 0），口径写在各自 note 中。

### 8.7 产物清单（other 追加）

- `raw/features/checklist-features.csv`（167 行数据 + 表头）与 `checklist-features.md`（167 行）
- `raw/features/screenshots/`：other-*.jpg（88 行证据 + other-tavern-01-import-sheet、other-tavern-22-add-dialog、other-companion-mode-light-before、other-companion-mode-restored 补充）+ 流程 93-initial-state、94-final-state、94-settings-home、95-model-capsule-restored、96-fix1-restore-startup、97-fix1-final-state、98-fix1-model-capsule-restored、99-fix1-final-state-after
- `raw/features/layouts/`：对应 json
- `raw/features/frames/`：other-*.frames.json + .jsonl（88 行 + 2 个补充动作）+ other-summary.json（50 行）+ features-summary.json（53 行）
- `raw/features/hypium-collect/other-s01..s04/`、`other-fix1/`；`raw/features/logs/hypium_mcp_20261229_150536.log`、`hypium_mcp_20261229_164532.log`、`other-logs-manifest.txt`

## 9. 补测 B（2026-12-30，s06-20261230-1705）other/launch/01 更新

- other/launch/01 启动画面编辑页 LaunchEditorPage：在 设置→外观→主题→启动画面→自定义 实测（动作 22 打开系统图片选择器 17:18:50、动作 23 选图→全屏预览页 17:19:06、动作 24 完成 17:19:40）；系统选择器可选图（所有照片/选项/编辑/完成），选图→完成返回 App 后启动画面仍为默认（自定义空占位），编辑行未出现 → **仍记不可用**（原因更新：Hypium 自动化下系统 PhotoPicker 返回空文件列表，launch_import.dart:143-164 pick() files.isEmpty→cancelled，无 toast；launch_screen_section.dart:53-73,92,95-97,118）。
- 证据：`raw/features/screenshots/other-launch-01.jpg`（选图预览页）、`raw/features/layouts/other-launch-01.json`、`raw/settings/screenshots/00-launch-picker-detail.jpg`、`00-launch-after-done.jpg`（完成后仍空占位）、`settings-appearance-11.jpg/json`（同页，settings/appearance/11 行）。
- 逐帧：`raw/features/frames/other-launch-01.frames.json/.jsonl` 由 0 帧占位替换为动作 23 实际逐帧（283 帧、build_p50 4.01ms、raster_p50 8.48ms、interval_p50 11.08ms、jank 47.52%；source 指向 `raw/settings/hypium-collect/archive-s06-20261230-1705/launch-01/23/23.sys.db`，边界帧差 1：284−0−283=1）；`raw/features/frames/other-summary.json` 50→51 行（新增 other-launch-01 行）。
- 计数：features+other 167 行状态不变（已测 103 / 不可用 64）；other 已测 50 / 不可用 38 不变；`raw/features/frames/` 0 帧文件 64→63 个。详见 `settings-report.md` §12。

## 10. 补测 B r3（2026-12-30 19:43~20:14，s11/s12/s13；features 组 6 行）

- 范围：features/schedules/01、features/jobs/01、features/hive/02、features/hive/05、features/hive/06、features/catalog/15。过程映射 `temp/r3/ops.jsonl`，证据/采集归档见 `raw/features/{screenshots,layouts,frames,hypium-collect,logs}`（s11-20261230-1943、s12-20261230-1953、s13-20261230-2011）。
- features/schedules/01 ScheduleDetailPage → **已测**（原不可用）：全部功能→自动化任务→新建任务（名称 r3-sched-test / 指令 reply ok / 关联对话=原会话）→ 创建后 `_open(created)` 直达详情页（action 51，274 帧，build_p50 1.83ms / raster 6.91 / interval 11.19 / jank 53.85%）：r3-sched-test·已开启·自定义 运行·明天 09:00 下次·关联对话·指令·编辑任务·立即运行（未点，耗 token）·运行记录「还没有运行过」·删除任务；编辑任务→ScheduleEditorPage（action 52）；删除任务→提醒「删除这个任务？会停止之后的运行，并删掉它的运行记录。原来的对话不受影响。」（action 55）→ 删除回 SchedulesPage 空态（action 56）。测试任务已删除；关联对话行未点（onTap=openSessionInChat）。
- features/jobs/01 JobOutputPage → **已测**（原不可用）：全部功能→后台任务（JobsPage 已结束 · 5，action 59）→ 点第 1 条任务 → JobOutputPage（action 60，277 帧，0.59/9.71/11.17/55.43）：任务输出 / 已完成 · 用时 1 分 00 秒 / 输出 2 行 + 复制/分享 / `$ date +%T; sleep 60; date +%T` / 19:00:20 / 19:01:20；点复制（action 61）；返回。复用当前会话既有后台任务（r2 18:59），零 token、未新发消息。未触发态：等待输出…（运行中且无输出）、没有输出（已结束且无输出）、最近 N 行（>1000 行裁剪）——当前 5 个任务均有输出且 <1000 行，依据 `ui/features/jobs_page.dart`。
- features/hive/02 RoomPage → **已测**（原不可用）：全部功能→蜂巢→拉一个群（NewRoomSheet：输入 hi，取消 Antigravity/OpenCode，仅留 SSH DSH，模型保持默认；成员配置模型列表无 Magpie：默认/V4.1 Flash/V4 Pro/V4.1 Flash 1017 华为 CodeGenie/GLM 5.2）→ 开始（action 90，267 帧，0.63/8.86/11.15/51.5；边界差 1、build_pair_missing=1）→ RoomPage（标题「hi / 1 个 Agent 和你」；用户消息 hi；Shannon 没能继续：`Internal error: turn failed: llm-deepseek: no API key for provider route "deepseek-official"…`；输入框「对大家说…」+ 发送箭头空输入禁用；右上「对谁说：大家」）。发送前按 §5 确认胶囊「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（`process-r3-capsule.jpg/json`，action 65，19:53:58，早于 action 90 建群 19:59:45；发送后复采 `process-r3-capsule2.jpg/json`，action 118，20:11:16 同为该值）；房间回合 0.1 秒失败、0 token；「去看看/停止」未出现（回合立即失败）；房间首条消息「hi」已随建群「开始」提交（未再额外发送）；测试群已删除（清理）。
- features/hive/05 RoomSideSheet → **已测**（原不可用）：点房间标题（action 91，283 帧，0.73/10.2/10.96/40.43）→ RoomSideSheet（群标题 hi·分工做·30 秒前开始·发言 1 用时 0 分钟·成员 Shannon/加成员·工作目录 /home/lsl/文档/deepseek-harness/默认工作区·聊天样式 气泡|纯文字·时间脉络·删除群）；点 纯文字/气泡 切换（action 92/93）；点 Shannon → 成员会话页（action 94）；删除群→提醒「删除群「hi」？」（action 99）→ 确认删除（action 100）。另有「对谁说：大家」→ RoomMembers sheet（成员/添加成员/聊天样式/删除群/关闭，action 96，286 帧，0.71/10.47/11.01/43.16）。
- features/hive/06 SecondLookSheet → **已测**（原不可用）：入口为聊天消息操作菜单（长按助手消息→更多→「叫别的 Agent 看看」）；sheet 打开（action 116，266 帧，0.65/8.11/11.12/50.57）：标题「叫别的 Agent 看看」、Agent 胶囊 Antigravity(选中)/OpenCode/DSH、重点输入「重点看什么？可以不填」、按钮「请它看看」、提示「请它独立看一遍，意见带回这里」；未点「请它看看」（会发送消息）；点纱罩关闭（action 117，199 帧）。
- features/catalog/15 TeamPage → **已测**（原已测，补开启/关闭/任务/消息）：全部功能→智能体团队（action 123，281 帧，0.61/8.99/11.17/54.29）：关闭态「这个对话没开团队模式 / 开启后，主智能体可以招募队友分工，大家共用一块任务板。」+ 开启团队模式；开启（action 124，267 帧，0.63/7.91/11.12/50.38）后：排查 Magpie…·都在待命·成员 1/任务 0/已完成 0·成员/任务/消息 三 tab·lead 当前·负责人·V4.1 Flash 101…·未运行·「在对话里请 AI 组建团队」；任务 tab「还没有任务」（action 125）；消息 tab「成员之间还没有消息」（action 126）；⋮「关闭团队模式」（action 128，281 帧，0.72/8.46/11.15/50.71）→ 回到关闭态。开启/关闭未触发模型回合（0 token；未点「在对话里请 AI 组建团队」）；发送前胶囊确认 `process-r3-capsule`（action 65，19:53:58，早于 19:59:45 建群；20:11:16 复采 `process-r3-capsule2`，action 118 同为该值）；测后已关闭团队模式。
- 计数：features 分组 已测 53→58 / 不可用 26→21（79 行不变）；features+other 167 行 = 已测 108 / 不可用 59（原 103/64）；frames 新增 25 行至 `raw/features/frames/features-summary.json`（53→77 行，其中 features-catalog-15 主逐帧由 s01 替换为 s13 action 123）。
- 设备恢复：回到原会话「排查 Magpie 缓存命中率与会话路由」·CachyOS@lsl·SSH 已连接、drawer 关闭、键盘收起（`temp/r3/98-chat-final.jpg/.json`、`99-restore-final.jpg/.json`）；模型/思考未再改动（会话胶囊「V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」，发送前 `raw/features/screenshots/process-r3-capsule.jpg/.json` 19:53:58、发送后复采 `process-r3-capsule2.jpg/.json` 20:11:16）；团队模式已关闭；测试定时任务已删除；测试群已删除。
- 遗留（如实记录，未清理）：① hive 建群时 SSH DSH 成员生成的会话「新对话」（19:59，Shannon，首轮因 deepseek-official 无 API key 失败）留在 host 会话列表；② 用 /login 在 OpenCode 留下的历史会话「New session - 2026-12-30T11:35:41.234Z」（非模型调用、0 token，未清理）；③ 设备曾因返回层级误退到其他 App（Gree），已用 start_app 回到 DSH Go；④ 未点「立即运行」「请它看看」「在对话里请 AI 组建团队」「发送」等耗 token 动作（这些动作均未发送消息；r3 仅 hive/02 建群「开始」提交了房间首条消息 hi 并触发失败回合 0.1 秒/0 token，未新增有效模型轮次）。

## 11. 补测 B r4（2026-12-30 20:23~22:14，other 组：酒馆 + 工坊 + 分享）

- 执行者：exec-r4-other（节点 9a623b90）；工作树 `reports/hypium-baseline/raw/features/`；过程 `nodes/9a623b90.../temp/r4/`，本轮报告 `nodes/9a623b90.../temp/exec-r4-other.md`。
- 结果：33 条不可用中 23 条改记**已测**（tavern 02/04/05/07/08/24/25/26/29/30/31/34/35/36/37/38/39/40/42/43/44、workshop/04、share_code/04）；tavern/23 补 r4 证据；仍不可用 10 条（tavern 09/11/13/14/17/18/27/41、share/06、share_code/03）。other 分组 已测 73 / 不可用 15（原 50/38）。
- 模型/token：**全程零发送、零 token**。酒馆对话页显示「还没配模型：填 DeepSeek Key，或加一个渠道」且输入框禁用（配好模型就能开始），故未点 帮我写/接着写/重新生成/开始试玩/让 AI 改/发送；未做 §5 模型切换（无需发送）。
- 不可逆操作：未点导出到系统（导出角色卡/导出 JSON/导出聊天记录/导出 EPUB·TXT/存相册/分享长图/玩法包导出）、未点卸载既有插件；临时创建的数据均已删除恢复（见下）。

### 11.1 新增已测 23 行读数

| 编号 | 页面/控件 | 主证据动作 | frames | build_p50 | raster_p50 | interval_p50 | jank% | frames_file | 结果摘要 |
|---|---|---|---:|---:|---:|---:|---:|---|---|
| other/tavern/02 | 酒馆对话页 TavernChatPage | 192 | 265 | 0.69 | 8.28 | 11.13 | 52.65 | raw/features/frames/other-tavern-02.frames.json | TavernChatPage 打开（林晚）：开场白 2/2 显示、底部「还没配模型：填 DeepSeek Key，或加一个渠道」+去配置、掷骰/没有人设/帮我写/接着写/语音输入、… |
| other/tavern/04 | 酒馆角色页 TavernCharacterPage | 134 | 276 | 0.66 | 7.74 | 11.02 | 44.73 | raw/features/frames/other-tavern-04.frames.json | TavernCharacterPage 打开（林晚）：对话/设定/配置三 tab；对话=开场白 1/2·开始；设定=作者说明+设定；配置=世界书/绑定的世界书/玩法包/显示方式（文… |
| other/tavern/05 | 编辑角色页 TavernCharacterEditPage | 169 | 275 | 0.7 | 8.57 | 11.12 | 50.36 | raw/features/frames/other-tavern-05.frames.json | TavernCharacterEditPage 打开（编辑角色）：基本（名字/昵称/标签/作者/版本）、设定（描述/性格/场景/开场白 1-2/示例对话/系统）；只读查看未保存 |
| other/tavern/07 | 世界书详情 TavernLorebookPage / TavernLorebookEntryPage | 137 | 290 | 0.65 | 8.77 | 11.08 | 47.06 | raw/features/frames/other-tavern-07.frames.json | TavernLorebookPage 打开（雨镇）：条目列表（地下室/镇长 等 3 条）+ 测一下 + 加一条；TavernLorebookEntryPage 打开：条目名/关键词… |
| other/tavern/08 | 测一下世界书 TavernLorebookTestPage | 142 | 269 | 0.96 | 8.55 | 11.24 | 54.48 | raw/features/frames/other-tavern-08.frames.json | TavernLorebookTestPage 打开并本地试跑：说一句话（含「来自剪贴板」提示），点测一下→「会带进提示词的（2）」列出 地下室/镇长；页面注明「仅测这一句加常驻条目… |
| other/tavern/24 | 草稿详情 TavernDraftPage | 154 | 278 | 0.63 | 10.06 | 11.07 | 47.29 | raw/features/frames/other-tavern-24.frames.json | TavernDraftPage 打开：林晚 / 草稿里的改动还没用到真的卡上 / 还没有改动 / 应用 0 处 / 另存为新的 / 导出为玩法包 / 历史版本 / 用草稿看提示词 … |
| other/tavern/25 | 草稿历史版本 TavernDraftHistoryPage | 155 | 279 | 0.63 | 8.75 | 11.18 | 54.68 | raw/features/frames/other-tavern-25.frames.json | TavernDraftHistoryPage 打开：第 2 版 现在 20:23；说明「回退会另存为新版，后续版本都在，图片和对话不受影响」 |
| other/tavern/26 | 草稿试用 TavernDraftTrialPage | 160 | 272 | 0.59 | 8.88 | 11.14 | 50.55 | raw/features/frames/other-tavern-26.frames.json | TavernDraftTrialPage 打开：试玩 / 第 1 句 / 会真的请求模型，按实际用量计费；最多四句 / 再加一句 / 开始试玩 |
| other/tavern/29 | 在对话里搜索 TavernSearchPage | 195 | 276 | 0.95 | 8.95 | 11.19 | 57.09 | raw/features/frames/other-tavern-29.frames.json | TavernSearchPage 打开：输入关键词搜本局全部分支和隐藏消息（不搜思考过程）；搜「旅店」→找到 1 条（林晚 12:42 命中片段）；点结果→全文 sheet（到对话… |
| other/tavern/30 | 书签 TavernBookmarksPage | 205 | 281 | 0.58 | 9.93 | 11.15 | 54.64 | raw/features/frames/other-tavern-30.frames.json | TavernBookmarksPage：空态「还没有书签 / 长按一条消息，选「加书签」」；加书签后列表显示「*你醒来时，发现自己躺在旅店二楼的床上…* 林晚 · 12:42」 |
| other/tavern/31 | 分支 TavernBranchesPage | 210 | 278 | 0.57 | 10 | 11.21 | 59.57 | raw/features/frames/other-tavern-31.frames.json | TavernBranchesPage 打开：显示 1 条（正在看）+ 说明「每行是一段直线剧情，缩进行是从上一行末尾岔出的分支…」 |
| other/tavern/34 | 群聊设置 TavernGroupPage | 14 | 247 | 0.58 | 7.51 | 11.22 | 57.32 | raw/features/frames/other-tavern-34.frames.json | TavernGroupPage 打开（群聊设置）：群名 林晚 / 怎么轮流说（自然·按顺序·随机·手动）/ 每轮最多几人 3 / 可以接着自己说 / 谁在里面（主持 林晚 50%·… |
| other/tavern/35 | 新建群聊 TavernGroupNewPage | 10 | 265 | 0.56 | 7.76 | 11.17 | 54.55 | raw/features/frames/other-tavern-35.frames.json | TavernGroupNewPage 打开：谁在里面（林晚/新角色）/ 名字 / 怎么轮流说（自然·按顺序·随机·手动）/ 至少选两个角色 / 建群（2 人） |
| other/tavern/36 | 编辑消息 TavernMessageEditPage | 229 | 271 | 0.88 | 9.27 | 11.21 | 57.04 | raw/features/frames/other-tavern-36.frames.json | TavernMessageEditPage 打开：编辑消息 / 林晚 / 消息文本 / 保存 |
| other/tavern/37 | 检视页 TavernInspectorPage | 216 | 277 | 0.57 | 9.52 | 11.2 | 54.35 | raw/features/frames/other-tavern-37.frames.json | TavernInspectorPage 打开（这一回合发了什么）：空态「这条没有记录 / 开场白、接上引擎之前的消息和示例回复没有检视记录」 |
| other/tavern/38 | 故事书 TavernStorybookPage | 221 | 264 | 0.56 | 7.75 | 11.2 | 56.65 | raw/features/frames/other-tavern-38.frames.json | TavernStorybookPage 打开：书名 / 整本 / 电子书（EPUB）/ 纯文本（TXT）/ 一共 1 句（隐藏消息不放进去）/ 长图 放最近 10/20/30 句 … |
| other/tavern/39 | 掷骰 sheet TavernDiceSheet | 223 | 281 | 0.66 | 10.38 | 11.13 | 52.14 | raw/features/frames/other-tavern-39.frames.json | TavernDiceSheet 打开：掷骰 / 1d20 / d4..d100 / 个数 / 加值 / 掷 / 关闭；本地掷骰 2d6 得 9（4+5）+ 再掷一次 / 放进输入框 |
| other/tavern/40 | 草稿提示词页 TavernDraftPromptPage | 158 | 273 | 0.62 | 9.43 | 11.27 | 55.88 | raw/features/frames/other-tavern-40.frames.json | TavernDraftPromptPage：把勾选的改动放进去，看下一轮会发什么；什么都不发送；接着哪段对话 新对话的第一句；点看提示词→本地渲染提示词 391 tokens 与各… |
| other/tavern/42 | 带玩法包导出页 TavernPackCardExportPage | 173 | 270 | 0.58 | 8.53 | 11.16 | 52.42 | raw/features/frames/other-tavern-42.frames.json | TavernPackCardExportPage 打开：导出（带玩法包）/ 先预览，确认没有阻断再导出 / 格式 PNG·JSON·CHARX / 带上卡里的图片 / 资源「这张卡… |
| other/tavern/43 | 草稿导出玩法包页 TavernPackDraftExportPage | 162 | 270 | 0.61 | 8.32 | 11.15 | 52.79 | raw/features/frames/other-tavern-43.frames.json | TavernPackDraftExportPage 打开：用这份草稿的角色定义和全部 0 处改动做一个新的 .dshpack / 包标识 林晚 / 版本 1 / 要带上的状态路径 … |
| other/tavern/44 | 导入体检页 TavernImportReportPage | 150 | 278 | 0.61 | 9.23 | 11.18 | 57.04 | raw/features/frames/other-tavern-44.frames.json | TavernImportReportPage 打开（导入体检·林晚）：部分能用 / 里面有 宏 6·世界书 1·世界书条目 3 等 / 没执行或要留意的条目列表 |
| other/workshop/04 | 已安装作品详情 sheet WorkshopInstalledSheet | 60 | 281 | 0.81 | 9.91 | 11.07 | 46.43 | raw/features/frames/other-workshop-04.frames.json | WorkshopInstalledSheet 打开：catppuccin mocha/latte 蓝色 / 类型 主题包 / 作品 ID catppuccin-mocha-blue… |
| other/share_code/04 | 分享桌搭设置 sheet _WorkshopSetupShareSheet | 62 | 252 | 0.67 | 10.46 | 11.17 | 56.18 | raw/features/frames/other-share_code-04.frames.json | _WorkshopSetupShareSheet 打开：分享桌搭/创意工坊作品 catppuccin mocha/latte 蓝色（主题包·AoiAihana·1.0.0，124 … |

### 11.2 仍不可用 10 行与依据

- **tavern/09、11、13、14、17、18、41**（资源库独立世界书详情/预设详情/编辑正则/试一下正则/玩法包详情/玩法包预览/玩法包导出动作）：需要资源库先有对应资源。资源库→导入→从文件导入打开系统文件选择器（安全访问文件）；经 hdc 推送 4 份示例文件（r4-test-lorebook/preset/regex.json、r4-test-pack.dshpack，测后已删除）到 Downloads，在「下载」中勾选（已选 1/50）点「完成」后返回资源库仍为「无」，无导入报告页、无新写入（tavern sqlite mtime 未变）；lorebook/preset/regex/pack 四次尝试均同。证据：`other-tavern-import-picker.jpg/.json`、`other-tavern-import-selected.*`、`other-tavern-import-result.*`（用户另在设备上手动截图观察到提示至相册）。
- **tavern/27（后台记录 TavernRunsPage）**：入口在 舞台→状态 tab，仅当卡有状态/问题项时渲染（`tavern_stage_panel.dart:758-761` 无状态/问题项早退 `_Waiting`）；示范卡无状态，状态 tab 只有空态「这张卡还没有状态 / 卡里定义了状态才会出现在这里」；且未发送模型回合无运行记录。证据：`other-tavern-02-stage.jpg/.json`。
- **share/06（ShareImportSheet）、share_code/03（ShareContentSheet）**：已生成会话分享链接 `https://go.chimneys.ai/c/PpOeZCeTne`（ShareLinkPage，后在「我的分享链接」删除撤销）与桌搭内联分享码 `https://go.chimneys.ai/share/#p=…`（分享桌搭仅主题→复制链接）；用 `dshgo://share/profile?p=…` 深链尝试（hypium `start_app_by_deep_link` 与 `aa start -A ohos.want.action.viewData -U`，覆盖前台/后台/冷启动、工作与酒馆模式、有效码与故意损坏码）均未弹出 ShareImportSheet、也无提示；对照 `dshgo://open/tavern` 可正常打开，说明链接路由可用而 share 码未被处理/未显示。ShareContentSheet 仅由 ShareImportSheet「查看内容」触发（`import_sheet.dart:387`），故无入口。证据：`other-share-06.jpg/.json`、`other-share-02-r4-generated.jpg/.json`、`other-share_code-04-theme-only.jpg/.json`、`other-share-06-deeplink.frames.json`。

### 11.3 工坊/分享可测项（workshop/04、share_code/04）

- **workshop/04**：设置→外观→主题→主题包与创意工坊→创意工坊→获取免费主题 `catppuccin mocha/latte 蓝色`（获取后详情按钮变「已安装 1.0.0」）→已安装→点作品→`WorkshopInstalledSheet`：类型 主题包 / 作品 ID catppuccin-mocha-blue / 版本 1.0.0 / 来自 go.chimneys.ai / 卸载 / 关闭。**测后卸载恢复**（确认框→已安装 tab 回空态）。证据 `other-workshop-04*.jpg/.json`。
- **share_code/04**：已安装 tab→分享我的桌搭→`_WorkshopSetupShareSheet`：创意工坊作品 catppuccin mocha/latte 蓝色（主题包·AoiAihana·1.0.0，124 B）+ 插件多选（已选 13 项·以文件分享）/下一步；下一步→分享配置（我的桌搭、12 个插件·1 件工坊作品、生成链接/复制链接/二维码/分享/存为文件）。多插件时点生成链接提示「用 Gist 生成链接」（需 GitHub）；逐项取消插件仅留主题（已选 13→1）后可生成内联分享码并复制到剪贴板。证据 `other-share_code-04*.jpg/.json`。

### 11.4 酒馆解锁方式与清理恢复

- 解锁：酒馆首页「试试示范卡」导入内置示范卡林晚（自带 3 条世界书条目、2 条开场白、作者说明、导入体检报告），角色页「开始」用开场白 2/2 新建对话（本地开场白，无模型调用）；「自己写一个角色」创建空白卡「新角色」以解锁群聊（需 ≥2 角色）。
- 清理：测试草稿已删除；测试群聊（林晚+新角色）长按删除对话；新角色、林晚（含对话）经 更多→删除角色 删除，酒馆首页回空态「还没有角色」（`other-r4-cleanup.jpg/.json`）；已装主题卸载；会话分享链接删除撤销（「还没有分享链接」）；hdc 推送的 4 份示例文件已删除；模式切回「工作」，回到原会话「排查 Magpie 缓存命中率与会话路由」·SSH（`other-r4-restore.jpg/.json`，drawer 关、键盘收）。
- 备注：过程中因抽屉/主页点击偏差一度落到「新对话」（含既有草稿：附件 dsh-go-guide-settings.md + 文本「关于 DSH Go App：外观888…」，未发送、未改动）与系统主页/其它 App（格力+），随后经深链/抽屉回到原会话；未改任何 App/系统设置。

### 11.5 采集归档

- 采集窗口 7 批：other-r4-s01（action 131..167）、s02（168..192）、s03（193..243）、s04（hypium-mcp 21:05 重启后 1..19）、s05（20..45）、s06（46..72）、s07（73..164，含清理与恢复）；`.sys` 已转 `.sys.db` 并硬链接归档到 `raw/features/hypium-collect/archive-other-r4-s01`~`s04`、`archive-other-r4-s07` 与 `archive-other-r4-other-r4-s05`、`archive-other-r4-other-r4-s06`（s05/s06 目录名为双前缀），各含 `<batch>/[<label>/]<id>/<id>.sys.db`。
- 新发布 frames：23 条主行 + 25 条补充行（`other-tavern-04-render-*`、`-more`、`-bound-lorebooks`、`-greeting2`、`other-tavern-05-blank`、`other-tavern-07-entry`、`other-tavern-08-run`、`other-tavern-29-result/-sheet`、`other-tavern-30-list`、`other-tavern-35-picked`、`other-tavern-39-roll`、`other-tavern-40-view`、`other-tavern-42-preview`、`other-tavern-43-preview`、`other-tavern-02-history/-menu/-state`、`other-tavern-23-r4`、`other-share_code-04-config/-copied`、`other-share-06-deeplink`、`other-r4-restore`）；已同步 `other-summary.json`（新增 48 行，其中 supplementary=true 25 行）。

## 12. 补测 B r5c 按钮级补测（2026-12-30 23:11~23:13，hypium-mcp 23:06:20 重启后；节点 9a623b90）

- 范围：features/catalog/15（智能体团队 TeamPage）、features/hive/06（SecondLookSheet）按钮级补测；零发送、零模型调用、可逆（团队模式开启后已关闭；未点「请它看看」「在对话里请 AI 组建团队」）。过程映射 `temp/r5c/`，归档 `raw/features/hypium-collect/archive-r5c-buttons/actions/{1..14}`（`trace-sizes.txt` 含 sha256），frames 14 条 `catalog-15-*.frames.json`、`hive-06-*.frames.json`（已追加进 `raw/features/frames/features-summary.json`，77→91 行）。
- **features/catalog/15**（action 1~8）：开启团队模式（action 1，259 帧，0.63/7.84/11.16/54.26%）→成员 tab（action 2，278 帧，0.57/6.57/11.19/53.79%）→任务 tab（action 3，275 帧）→消息 tab（action 4，238 帧，interval_max 102.82ms）→⋮ 菜单（action 5，281 帧）→关闭团队模式（action 6，279 帧，0.64/9.13/11.19/55.04%）→返回全部功能（action 7，276 帧）→返回聊天（action 8，240 帧）。三 tab 均逐一点击；未点「在对话里请 AI 组建团队」（会调模型）。截图 `raw/features/screenshots/features-catalog-15-members.jpg`、`features-catalog-15-off2.jpg`，布局 `raw/features/layouts/features-catalog-15-{on,members,tasks,messages,menu,off}-r5c.json`。
- **features/hive/06**（action 9~14）：长按助手消息→菜单（action 9，279 帧，0.86/14.73/14.84/100%，含复制/引用/朗读/更多/全选）→更多（action 10，277 帧，0.68/9.03/11.12/50.36%）→「叫别的 Agent 看看」（action 11，265 帧，0.63/8.16/11.13/51.89%：SecondLookSheet 标题「叫谁看一眼」、胶囊 Antigravity/OpenCode/DSH、说明「请它看看会调用一次模型」、关闭）→胶囊 OpenCode（action 12，263 帧，0.67/8.24/11.14/51.91%）→胶囊 DSH（action 13，271 帧，0.63/8.12/11.14/51.11%）→关闭（action 14，241 帧，0.66/12.42/12.50/97.92%）。未点「请它看看」（会调模型）；sheet 内无「重点输入」输入框（布局仅胶囊+请它看看+关闭）。截图 `raw/features/screenshots/features-hive-06-capsule-dsh.jpg`，布局 `raw/features/layouts/features-hive-06-{longpress,more,capsule-oc,capsule-dsh}-r5c.json`。
- 计数：features-summary 77→91 行（+14）；features/frames 224→238 对；checklist 行数/状态不变（167 行 18 列）。

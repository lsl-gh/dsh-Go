# Hypium MCP 设置页测量报告（settings 分组）

- 节点：72298b84-b72f-4af2-8b01-5e9b5e7a191e（cycle hypium-baseline）
- 设备：nova 14 Ultra（hdc 192.168.1.130:5555，90Hz，fix4 HAP 5be22725…，2026-12-26 18:12:44.115 +08）
- 源码基准：/home/lsl/dev/dsh-Go-main，分支 perf/ohos-frame-smoothness，HEAD e9e650c（只读，未修改）
- 测量时间：2026-12-28 14:46 ~ 16:35（s01/s02）；2026-12-28 17:18 ~ 17:52（fix-1 补测/重测批次 s03）；2026-12-28 18:32 ~ 20:54（fix-2 批次 s04，386 个动作）；2026-12-28 22:03 ~ 22:43（fix-3 批次 s05，143 个动作）；2026-12-30 17:04 ~ 17:50（补测 B 批次 s06，7 个动作）；2026-12-30 19:30 ~ 19:45（r3 s10 remote 14/19）；2026-12-30 22:24 ~ 22:42（r5/r5b 视频 B 加载态 8 个动作）；2026-12-30 23:09 ~ 23:26（r5c 按钮级 36 个动作）；r6 于 2026-12-30 23:30~23:55 统一校验（不操作设备）
- 采集工具：Hypium MCP（只通过 MCP 操作设备）；采集窗口 start_data_collect → 动作 → stop_data_collect → generate_report → tools/frame-metrics.mjs 复算。

## 1. 覆盖统计

| 状态 | 数量 | 占比 |
| --- | ---: | ---: |
| 已测 | 86 | 65.6% |
| 失败 | 0 | 0% |
| 不可用 | 45 | 34.4% |
| 未测 | 0 | 0% |
| 合计 | 131 | 100% |

- 131 条 settings 分组 page-inventory 条目全部有且仅有一行：`raw/settings/checklist-settings.csv`（18 列，与模板完全一致）与 `raw/settings/checklist-settings.md`。
- 已测 86 条全部有真实 trace；不可用 45 条中 42 条 frames=0 占位（逐条附 screenshot/layout 与源码出处），另 3 条 appearance/07、appearance/11、remote/13 按不可用记但带实际逐帧 283/282/280 帧（补测 B r1/r3）。
- 补测 B 改判（2026-12-30）：settings/page/06、settings/media/01、settings/media/02（r1 s06）与 settings/remote/14、settings/remote/19（r3 s10）由不可用改记已测；settings/appearance/07、11 与 remote/13 仍不可用但补实际逐帧；settings-summary 768 行 = 89 条 checklist 有帧行（86 已测 + 3 不可用带帧）+ 679 条补充/流程/按钮级（fix-2 386 + fix-3 143 + 补测 B 新增 39：s06 1 + s10 6 + r5/r5b videoB 8 + r5c 24 + 旧滚动/流程/extra-01 111）；`raw/settings/frames` 810 对。
- r6 修复：r5c 生成按钮级 frames 时覆盖的 `settings-media-01`（action 34/242 帧）与 `settings-remote-19`（action 3/270 帧）主 frames 已从归档库重建；r5c 覆盖件另存 `settings-media-01-reenter`（action 21/269 帧）与 `settings-remote-19-reenter`（action 59/266 帧），并补入 `settings-remote-13`（action 25/280 帧）行，settings-summary 765→768。
- 已测的 screenshot/layout 证据：`raw/settings/screenshots/<编号去斜杠>.jpg`、`raw/settings/layouts/<编号去斜杠>.json`（86 条都有）；45 条不可用的 screenshot/layout 列均引用父页/状态页证据（非 —）。
- 下方 §8~§15 的 fix-1~fix-4、r1/r3/r5/r5c 日志数字为当时状态，保留历史记录；最新计数与读数为本节、§2 与 §3。

## 2. 关键读数

86 条已测 trace 汇总（`raw/settings/frames/settings-summary.json` 768 行；checklist 89 条有帧行 = 86 已测 + appearance/07、11、remote/13）：

- build_p50 中位数：0.63 ms（最大 6.74 ms，settings-models-03）
- raster_p50 中位数：9.20 ms（最大 32.03 ms，settings-appearance-02）
- interval_p50 中位数：11.17 ms（最大 32.18 ms，settings-appearance-02）
- jank_pct 中位数：53.39%（≥90% 5 条：models-03、appearance-01/02/03、engineparams-03；100% 3 条：models-03、appearance-02/03）
- 最低帧数 settings-appearance-02 97 帧；最高帧数 settings-engineparams-05 291 帧
- 前 5 raster_p50：appearance-02 32.03、appearance-03 28.70、models-03 16.23、appearance-01 14.58、about-04 13.06
- 前 5 interval_p50：appearance-02 32.18、appearance-03 28.77、models-03 16.28、appearance-01 14.83、about-04 13.13
- 前 5 build_p50：models-03 6.74、appearance-06 3.16、appearance-09 2.75、appearance-10 2.55、about-03 1.51
- 逐帧校验：89 条有帧行 0 违规（per_frame.length == frames；intervals.length == frames-1；|begin_frame_n - pipeline_full_n - frames| ≤ 1）；42 条不可用 0 帧占位 + 1 条 fix-2 动作 settings-fix2-692-usage-back（action 317，WebView 内返回 0 帧）为空；边界帧差 1 共 17 条（16 已测 + appearance/11），build_pair_missing 6 条（page/01、page/27、interface/02、remote/01、remote/19、engineparams/05）。
- 6 条不可用带帧行读数（不计入上面 86 条）：appearance/07 283 帧 2.61/9.16/11.12/51.42%、appearance/11 282 帧 3.15/9.49/11.11/50.18%、remote/13 280 帧 0.58/9.39/11.22/58.06%。
- 滚动逐帧（流程级 110 条 = 原 63 条 + fix-2 补 47 条）：frames 中位 376、raster 中位 8.73ms、interval 中位 11.11ms、jank 中位 49.53%；hub 滚动 action 28–30（settings-hub-scroll1..3：raster 10.68/9.57/8.49ms，jank 48.56/50/49.74%）；6 条旧滚动（diag-scroll2、ep-scroll1/2、subagent-scroll1、agentloop-scroll1、mainhub-scrollup2）旧 trace 不可恢复，不再提供 frames。

## 3. 失败 / 不可用 / 未测摘要

### 失败（0）
- A 项改判（2026-12-29）：原 3 条失败改记不可用（依据见下）：settings/about/02 StarPromptDialog（OHOS 构建未设 DSH_STAR_PROMPT）、settings/about/05 船票弹层（Hypium 无多连击，需 2200ms 内 10 连击）、settings/systemaccess/01 AccessItemPage（权限已开启，onTap=null，layout 无 clickable）。
- settings/remote/15 AgentSignInPage 已在 fix-3 改记已测；settings/interface/01 QuickPanelItemsSheet 已在 fix-2 改记已测。

### 不可用（45）
- Android 专有/鸿蒙不显示（21）：page/08、page/11~16（7 条）、phone/01~14（14 条）；依据 state/android_features.dart:29 等（见 checklist 备注）。
- 外观 3：appearance/extra-01 占位行、appearance/07、appearance/11（补测 B 实测仍不可用：Hypium 自动化下系统图片选择器可选图，但选图完成后自定义壁纸/启动画面未写入，带实际逐帧 283/282；依据 wallpaper_section.dart / launch_screen_section.dart / launch_import.dart）。
- 模型 3（models/05、06、07：订阅/条件入口未满足）、引擎参数 2（engineparams/02、09；09 bitset 遍历 14 个插件配置页确认无该字段）、系统操作/权限 2（systemactions/02、systemaccess/01 权限已开 onTap=null）、关于 3（about/02 StarPrompt 未启用、about/05 船票需 10 连击工具限制、about/06 彩蛋窗口）、远程 Agent 11（remote/05、06、07、11、12、13、16、21、22、23、24；remote/13 Antigravity 未登录无法进入 AgentInstructionFilePage，带 280 帧；remote/16 acp:pi 未安装）。
- 补测 B 改判后原不可用项已解决：page/06 回复偏好、media/01~02（r1 已测）、remote/14、remote/19（r3 已测）；合计不可用 50→47→45。

### 未测（0）
- 无。

> 说明：§8 及以下为各轮历史日志（含 fix-1~fix-4、r1/r3/r5/r5c 细节与旧时点数字），最新计数与读数以顶部 §1~§3 与最新 checklist 为准。

## 4. 强制模型确认与发送流程

- 节点全程零发送（未点击任何发送消息/触发模型调用按钮）；fix-1 批次同样零发送、未切换模型/思考档位。
- 初始模型确认：`raw/settings/screenshots/02-settings-model-check.jpg` / `raw/settings/layouts/02-settings-model-check.json` 的 capsule 语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」；未切换模型，结束未改模型/思考档位。

## 5. 设备恢复证据

- 初始状态：`raw/settings/screenshots/01-settings-initial.jpg` / `raw/settings/layouts/01-settings-initial.json`（聊天页「排查 Magpie 缓存…」、SSH 已连接、drawer 关闭）。
- fix-1 开始状态：`raw/settings/screenshots/08-fix1-initial.jpg` / `raw/settings/layouts/08-fix1-initial.json`（设备停在桌面，start_app 回到 DSH Go 聊天页）；fix-1 结束状态：`raw/settings/screenshots/09-fix1-final-state.jpg` / `raw/settings/layouts/09-fix1-final-state.json`（聊天页「排查 Magpie 缓存…」、drawer 关闭、键盘收起；layout 中 drawer 项=0）。
- 最终状态：`raw/settings/screenshots/settings-final-state.jpg` / `raw/settings/layouts/settings-final-state.json`（s02 结束时聊天页、drawer 关闭、键盘收起），get_current_app 已确认。
- fix-2 开始状态：聊天页「排查 Magpie…」、drawer 关闭（get_current_app=ccchimneyyy.dsh.go）；结束状态：`raw/settings/screenshots/10-fix2-final-state.jpg` / `raw/settings/layouts/10-fix2-final-state.json`（聊天页、drawer 关闭、键盘收起）。
- fix-3 开始状态：聊天页「排查 Magpie…」、drawer 关闭（get_current_app=ccchimneyyy.dsh.go）；结束状态：`raw/settings/screenshots/settings-fix3-final-state.jpg` / `raw/settings/layouts/settings-fix3-final-state.json`（聊天页、drawer 关闭、键盘收起）。fix-3 所有切换均恢复原值（主题工坊预览 浅色→深色→浅色、全部颜色 深色→浅色、选择模型 sheet 全选→全不选/勾选→取消、SSH 登录方式 私钥→密码、鲸屿镜头 小鲸鱼/铭牌→全览、氛围 深夜/落日→清晨、海报配色 星空观测站→林间书屋；主题工坊未保存关闭、表单未保存返回）。
- 补测 B（2026-12-30，s06）开始状态：聊天页「排查 Magpie 缓存命中率与会话路由」·CachyOS@lsl·SSH、drawer 关闭、键盘收起；期间切到本机 host 测 settings/page/06（个人偏好），测后清空恢复「未设置」并切回 SSH 主机与原会话；结束状态 `raw/settings/screenshots/00-restored-session.jpg` / `raw/settings/layouts/00-restored-session.json`（聊天页「排查 Magpie 缓存命中率与会话路由」、CachyOS@lsl·SSH 已连接、drawer 关闭、键盘收起）。恢复核对：媒体插件 @ccch1mneyyy/dsh-media 0.4.0 已卸载（插件数回到 49、图像与视频页回到空态 settings-media-restored-empty.jpg/json）；壁纸/启动画面未写入（保持默认，00-wp-final-check.jpg、00-launch-after-done.jpg）；个人偏好恢复「未设置」（settings-page-06-restored.json）；零发送、零模型调用、未切换模型/思考档位。
- 过程副作用：无设置项被改动（s02 曾点「明暗」浅色后立即点「跟随系统」恢复原值；fix-1 点「极简几何」后立即点「扁平双色」恢复原值；壁纸/启动画面仅点「预览」后返回；fix-2 所有切换均恢复原值：通知 6 开关、后台 2 开关、语音识别/音色、界面 10 项、隐私上传、宠物/大小/安静、桌面图标 夜幕→雾蓝、明暗 跟随系统、配色 雾蓝、权限 完全权限、子代理模型、系统操作 开、远程连接上次主机 开、联网搜索新版 API 开→关；联网搜索「新版搜索 API」字段保留用户覆盖 false，与原默认 false 行为一致）；未修改系统设置/生产代码/测试/夹具。

## 6. 采集归档与数据完整性

- 采集批次：`raw/settings/hypium-collect/s01-20261228-1451`（模型确认，动作 1–2）、`s02-20261228-1452`（主采集窗口，动作 3–346，344 个动作）、`s03-fix1-20261228-1741`（fix-1 补测/重测，动作 22–65，44 个动作）、`s04-fix2-20261228-1832`（fix-2，动作 1–386，386 个动作）、`s05-fix3-20261228-2203`（fix-3，动作 1–143，143 个动作）、`s06-20261230-1705`（补测 B r1，7 个动作）、`s10-20261230-1930`（补测 B r3，35 个动作）；含 context-<id>.json、stability.json、detect_result.json、trace-sizes.txt。r5/r5b/r5c 未建批次目录（未调用 generate_report），动作直接归档在 `archive-r5-videob/`、`archive-r5b-videob/`、`archive-r5c-buttons/`、`archive-r5c-pre/`、`archive-r5c-interrupted/`（r5c 的 `actions/{17..36,57..66}` 与 label 目录并存）。
- context-*.json 共 1077 个（`context-<id>.json` 961 + 动作目录 `context.json` 116；stability.json 7 份、detect_result.json 7 份 1647 条），见 baseline-report §2.4。
- 日志：`raw/settings/logs/s01-20261228-1451.log`、`s02-20261228-1452.log`（hypium_mcp_20261228_144805.log）、`s03-fix1-20261228-1735.log`（hypium_mcp_20261228_173518.log）、`s04-fix2-20261228-1832.log`（hypium_mcp_20261228_183208.log，18:32:08 启动，7752 行 974129 B，含 386 个动作与 20:56:52 Server shutdown）、`s05-fix3-20261228-2203.log`（hypium_mcp_20261228_220332.log，3019 行 392274 B，含 22:42–22:43 detector 尾部）、`s06-20261230-1705.log`、`s10-20261230-1930.log`（另 `pre-collect-output-ids-s06.txt`）；前 5 份归档与 output/ 源日志逐份 sha256 一致。
- 逐帧：`raw/settings/frames/` 共 810 对 *.frames.json/.jsonl = 89 条 checklist 有帧行（86 已测 + appearance/07、11、remote/13 3 条不可用带实际逐帧）+ 679 条补充/流程/按钮级（fix-2 386 + fix-3 143 + 补测 B 新增 39：s06 1 + s10 6 + r5/r5b videoB 8 + r5c 24 + 旧滚动/流程/extra-01 111）；`settings-summary.json` 768 行（89 条 checklist 有帧行 + 679 条补充/流程/按钮级）；43 个 0 帧文件 = 42 条不可用占位行 + 1 条 fix-2 动作 `settings-fix2-692-usage-back.frames.json`（action 317 go_back 在用量明细内嵌 WebView 内返回未产生 Flutter 帧，已加 note）。r6 已从归档库重建被 r5c 覆盖的 `settings-media-01`（action 34/242 帧）与 `settings-remote-19`（action 3/270 帧）主 frames，r5c 覆盖件另存 `settings-media-01-reenter`（action 21/269 帧）与 `settings-remote-19-reenter`（action 59/266 帧），并补入 `settings-remote-13`（action 25/280 帧）行（765→768）。
- 大 .sys 未复制：旧 387 个目录保留于 `/home/lsl/.local/share/hypium-mcp/output/<id>/`；fix-3 的 143 个新 .sys.db 归档于 `output/archive-settings-fix3/<id>/<id>.sys.db`；补测 B 新批次归档于 `raw/settings/hypium-collect/archive-s06-20261230-1705/`、`archive-s10-20261230-1930/`、`archive-r5-videob/`、`archive-r5b-videob/`、`archive-r5c-buttons/`、`archive-r5c-pre/`、`archive-r5c-interrupted/`（`<label>/<id>/<id>.sys.db`，trace-sizes.txt 记字节与 sha256；旧归档在 `output/archive-settings-s02-s03-fix1/`、`archive-settings-fix2/`、`archive-settings-fix3/`）。
- 第三方插件内容未测、未建行、未计数。
- 数据完整性注记（fix-1 期间）：hypium-mcp 的 action_id 计数在进程重启后从 1 重置（mcp-hub 17:17/17:35 重启），fix-1 新动作 22–65 覆盖了旧动作 22–65 的 output 目录（旧 1–21 亦被覆盖）。旧帧数据已在覆盖前（17:14）由旧 .sys.db 重算落盘；已从覆盖前备份恢复可恢复的旧 .sys.db（ids 40/42/43/45/48/49/53/63/65）并重算对应 frames；**5 条 checklist 行**（settings/page/34、page/36、page/37、page/39、about/05）的旧 trace 不可恢复，其 frames 保留 17:14 落盘值（source.db_sha256 为旧库哈希，与当前 output/<id>.sys.db 不一致）；6 条旧滚动（diag-scroll2、ep-scroll1/2、subagent-scroll1、agentloop-scroll1、mainhub-scrollup2）不再提供 frames。
- 数据完整性注记（fix-2 期间）：mcp-hub 18:25 重启使 action_id 再次从 1 重置，fix-2 动作 1–386 覆盖了 output/1–346 及 347–377 目录。采集前已将旧帧引用的 177 个旧 .sys.db 备份至 `output/archive-settings-s02-s03-fix1/<id>/<id>.sys.db`（含 136 个 summary 行 + 41 个滚动/其他）；generate_report（客户端 60s 超时但服务端完成，detect_result 落盘 20:54）后：① 177 个冲突 id 的新 .sys.db 复制到 `output/archive-settings-fix2/<id>/<id>.sys.db`，新 frames 的 source.db_path 指向该归档；② 旧 .sys.db 回填 `output/<id>/<id>.sys.db`，旧 frames 路径与哈希保持可校验；③ fix1 swipe 40/45/48/49/53 的 .sys.db 被回填旧库覆盖，已由保留的 fix1 .sys 重新生成到 `temp/fix2-resys/<id>.sys.db` 并作为其 frames 源；④ 39 条 s02 滚动与 33/37/50 直接使用回填的旧 .sys.db。校验：569 条 summary 行中 564 条 source.db_sha256 与 source.db_path 当前文件一致，仅上述 5 条旧行不一致（旧 trace 不可恢复）；全部 628 对 frames 的 per_frame/intervals 校验通过。
- 数据完整性注记（fix-3 期间）：mcp-hub 空闲自退后 action_id 再次从 1 重置。fix-3 采集前将 output/1–387 全部旧目录（旧 .sys + 旧 .sys.db）移至 `output/archive-settings-pre-fix3/`；采集 143 个动作并 generate_report（48.7s 成功）后：① 143 个新 .sys.db 移至 `output/archive-settings-fix3/<id>/<id>.sys.db`，新 frames 的 source.db_path 指向该归档；② 旧 387 个目录原样移回 `output/1–387`，旧 frames 路径与哈希保持；③ 新 .sys 与临时 context 清理（context 已归档 hypium-collect/s05-fix3）；④ 20 条子页/remote-15 主帧复制为规范文件 `settings-<编号>.frames.json`（旧副本备份于 `temp/fix3-old-canonical/`）。校验：724 条 summary 行中 562 条带 source（386 fix2 + 143 fix3 + 20 更新 checklist 行 + 1 interface-01 + 12 补齐 checklist 行），与当前文件一致；51 条旧 checklist 行沿用原无 source 行（其 frames JSON 的 source 见下）；771 个 frames JSON 中 724 条带 source，719 条 source.db_sha256 与当前文件一致，5 条旧行不一致（page/34、page/36、page/37、page/39、about/05），47 条不可用 frames=0 占位无 source；另 1 条 fix-2 动作 settings-fix2-692-usage-back（action 317，go_back）0 帧（WebView 内返回未产生 Flutter 帧，已在 frames JSON 与 summary 行加 note；0 帧文件共 48 个）；全部 771 对 frames 的 per_frame/intervals 校验通过（frames>0 无违规）。
- 数据完整性注记（补测 B / s06，2026-12-30）：采集窗口 17:04~17:50，动作 7/22/23/34/36/64/68 共 7 个（action 7 壁纸自定义 17:06:49、22 启动画面自定义 17:18:50、23 选图预览 17:19:06、34 选「火山方舟·图片」17:27:07、36 API 根地址→MediaUrlSheet 17:28:21、64 个人偏好页 17:47:11、68 保存 17:48:41）；未跑 generate_report（按约定用 `trace_streamer_linux <id>.sys -l I -e <id>.sys.db` 逐动作转换）。归档：`raw/settings/hypium-collect/s06-20261230-1705/`（context-7/22/23/34/36/64/68.json 7 个 + stability.json + detect_result.json + trace-sizes.txt 含 .sys/.sys.db sha256 与归档路径）、`raw/settings/hypium-collect/archive-s06-20261230-1705/<label>/<id>/<id>.sys.db`（appearance-07/7、appearance-11/22、launch-01/23、media-01/34、media-02/36、page-06/64、page-06-save/68，各附 context.json）、日志 `raw/settings/logs/s06-20261230-1705.log`（hypium_mcp_20261230_165954.log）。7 个新 frames 的 `source.db_path` 指向该归档、`source.db_sha256` 与归档文件一致；校验：7 条新 frames 的 per_frame.length==frames、intervals==frames−1、|begin_frame_n − pipeline_full_n − frames|≤1 全部通过（media-01 差 1、appearance-11 差 1、other/launch-01 差 1 已在 checklist 备注）。

## 7. 产物清单

- 清单：`raw/settings/checklist-settings.csv`、`raw/settings/checklist-settings.md`
- 证据：`raw/settings/screenshots/`（229 个 = 原 158 + 补测 B 新增 71：r1 44 + r3/r5/r5b/r5c 新增 27，含 `settings-appearance-07/11.jpg`、`settings-media-01/02*.jpg`、`settings-page-06*.jpg`、`settings-media-restored-empty.jpg`、`00-*` 过程证据、`process-videoB-*`、`process-r5c-*`、`settings-remote-13/19*.jpg` 等）、`raw/settings/layouts/`（742 个 = 原 648 + 补测 B 新增 94）
- 逐帧：`raw/settings/frames/`（810 对 = 89 条 checklist 有帧行（86 已测 + appearance/07、11、remote/13）+ 679 条补充/流程/按钮级 + `settings-summary.json` 768 行）；other/launch/01 的逐帧在 `raw/features/frames/other-launch-01.frames.json/.jsonl`（283 帧，`raw/features/frames/other-summary.json` 99 行）
- 归档：`raw/settings/hypium-collect/`（7 批：s01/s02/s03-fix1/s04-fix2/s05-fix3/s06-20261230-1705/s10-20261230-1930 + 7 归档：archive-s06-20261230-1705、archive-s10-20261230-1930、archive-r5-videob、archive-r5b-videob、archive-r5c-buttons、archive-r5c-pre、archive-r5c-interrupted）、`raw/settings/logs/`（8 个文件：s01~s06、s10 共 7 份日志 + pre-collect-output-ids-s06.txt；前 5 份与源日志 sha256 一致）
- 节点报告：`.superworker/nodes/72298b84-b72f-4af2-8b01-5e9b5e7a191e/report.md`、`fix-1.md`、`fix-2.md`、`fix-3.md`、`fix-4.md`；过程脚本与原始输出：节点 `temp/`（`fix1-*.mjs`、`fix2-*.mjs`、`fix3-*.mjs`、`fix4-verify.mjs`、`ops.jsonl`、`ops-fix2.jsonl`、`ops-fix3.jsonl`、`fix1-action-map.json`、`fix2-action-map.json`、`fix3-action-map.json`、`fix3-old-canonical/`、`fix4-old-logs/` 等）

## 8. fix-1 修订记录（对应 review-1.md）

- C1：settings/hub/extra-01、extra-02 重测并替换为独立证据（extra-01：账号卡 action 24→AccountPage、引擎卡 action 26→EngineScreen；extra-02：社区 action 31→CommunityPage、hub 滚动 action 28–30；不再复用 settings/page/01）。
- C2：settings 滚动场景逐帧落盘：hub 滚动 action 28–30 → `settings-hub-scroll1..3.frames.json/.jsonl`，另补 63 条滚动逐帧（含 about 52/54；另 extra-01 引擎卡补充动作帧 1 条），写入 `settings-summary.json` 滚动行并在 checklist page/01、page/40、page/39、page/33、page/02、page/34、page/35 备注索引。
- C3：59 条不可用逐条补 screenshot/layout 引用与源码出处（文件:行/符号），checklist screenshot/layout 列非 — 59/59、备注含「依据：」59/59；appearance/05、08、10、14 经实测改记已测（不可用 63→59、已测 63→67）。
- m1：Android 专有计数 15→21（21+1+2+35=59）。
- m2：context 计数 347→346（s01 2 + s02 344；另 fix-1 s03 44 个单列）。
- m3：68 条 traced frames 与滚动 frames 全部按 `--label <编号/label>` 重算（label 非数字 0 处）；66 对数字名副本移出 frames/（备份于节点 `temp/numeric-frames-backup/`）。
- 复核：`node .superworker/nodes/72298b84-b72f-4af2-8b01-5e9b5e7a191e/temp/validate-checklist.mjs` → exit 0（rows=131, byStatus 已测67/失败5/不可用59, traceRows=72, issueCount=0）。

## 9. fix-2 修订记录（对应 review-2.md）

- C1：逐页操作设置主页/全部子页按钮/开关/行/搜索框并落盘（386 个动作，action 1–386；59 行 checklist 更新操作记录/结果/备注；逐帧 settings-fix2-<seq>-<slug>.frames.json，summary 569 行）；操作范围含通知 6 开关、语音/朗读声音、后台运行、联网搜索、权限、隐私与分享、宠物、界面（含「显示的入口」QuickPanelItemsSheet）、本机引擎（网页版/自动启动/诊断行）、插件（插件市场免责声明/连接器与 MCP/MCP 详情/插件详情）、插件清单（搜索/结果/预设 tab）、子代理/Agent 循环/命令执行、诊断、关于、账号、设置主页（搜索设置/对话字号/完成后收起过程/语言）、全部功能（技能/自动化任务）、远程主机、Linux 环境、图像与视频等。
- C2：engineparams/01（PluginInventoryPage→DeepSeek 会话日志上传→设置→GeneralSettingsPage，action 51）、03（时间线 SchemaDocumentationSheet，action 62）、04（联网搜索 API Key→SecretFieldSheet，action 254）、05（时间线 Level prompts→DictFieldSheet，action 71）、06（Rollup factors→ListFieldSheet，action 64）、07（Progress decimals/Interval ms→NumberFieldSheet，action 66/73）、08（Task prompt→TextFieldSheet，action 69）、10（DS Harness Remote/Cremator JSON→SequenceFieldSheet，action 98/100/115）、appearance/04/06/09（内联 AppIconPicker/WallpaperPicker/LaunchScreenPicker 实测点选并恢复，action 218/219、222/227/228、221/225/226）、pets/01（内联 PetPicker 点选 小粉鱼→鲸娘 恢复，action 207/208）共 12 项改记已测；engineparams/09 bitset 遍历 14 个插件配置页无该字段，仍记不可用并附验证证据。
- m1：page/04（权限，恢复完全权限，action 283–291）、page/05（个性化实际仅 工作方式/Agent 预设）、page/18（图像与视频空态+安装风险取消）、page/27（后台运行实际仅 当前状态/连续任务保护/静音音频保护）、models/08（实际为添加渠道 ProviderFormPage）结果按 layout 更正；appearance/12 显式点 跟随系统（action 383）、appearance/13 显式点 雾蓝（action 384）恢复原值，截图 settings-appearance-12-13-restored.jpg。
- m2：15 条边界帧差 1 与 6 条 build_pair_missing>0 checklist 行备注已补写（备注列 grep「边界」「build_pair」= 15 / 6；fix-3 复核后按当前 84 条主 action 为 16 条边界帧差 1 / 6 条 build_pair_missing>0，见 §10）。
- m3：补 47 条滚动逐帧（fix1 swipe 8 条 + s02 上滑/to-top/findtop 39 条）；hub-scroll4/about-scroll2 由 fix1 action 48/53 补齐；6 条旧滚动不可恢复已如实列出；report.md 帧文件计数由 194 更正为 628（*.frames.json/.jsonl 各 628）。
- 复核：`node .superworker/nodes/72298b84-b72f-4af2-8b01-5e9b5e7a191e/temp/validate-checklist.mjs` → exit 0（rows=131, byStatus 已测80/失败4/不可用47, traceRows=84, issueCount=0）。

## 10. fix-3 修订记录（对应 review-3.md）

- C1：19 条子页行补测页面内操作（143 个动作，action 1–143，采集窗口 s05-fix3），逐页更新操作记录/结果/备注与主帧（summary checklist 段 84 行、fix-3 段 143 行）；appearance/08/10 预览页记录打开/关闭动作与实测读数（appearance/10 自动关闭无法在关闭前截图，用 action 40 280 帧覆盖全过程并注明）。
- C2：settings/remote/15 改记已测（action 108，Antigravity AgentSettingsPage 未滚动点「登录」行 500,303 → AgentSignInPage；实测登录方式/主机终端命令 agy acp --login/自定义渠道→Antigravity 模型渠道页，未实际登录），替换 settings-remote-15.jpg/json；settings/remote/16 保留不可用，依据改为 acp:pi 未安装（AgentsPage「更多 Agent」与 ModelChannelsPage 均显示 Pi 未安装）。
- m1：summary checklist 段 settings-interface-01 行更新为 action 188/272（source 指向 output/188/188.sys.db）；补齐 12 条 checklist 行（appearance/04/06/09、pets/01、engineparams/01/03/04/05/06/07/08/10）；§2 与 report.md 按当前 84 条重算。
- m2：12 条改记已测行删「frames=0 占位」并写实际帧数；ep05/08/10 补边界帧备注、ep05 补 build_pair_missing=1；interface/01 改 bpm=0、主逐帧改 action 188/563、删「失败即结论」；57 条主逐帧指针统一为 action_id 对应 frames_file（另 interface/01 按复核指定指向 settings-fix2-563-iface-quickpanel-items.frames.json）。
- m3：19 条子页结果改为实测结果；remote/09（Claude 未安装：安装/CLI 与路径；Antigravity：登录/模型渠道/新对话默认值/扩展与指令/版本/CLI 与路径）、remote/11（无 API Key 行入口，Antigravity 有共享模型渠道）、remote/14（扩展与指令 Header 不可点，开一次对话后可看）、remote/16（acp:pi 未安装）结果与依据更正。
- m4：§1 已测 81/失败 3/不可用 47；§3 失败 3 条、Android 专有 1+6+14=21；§6 5 批采集/919 context/5 日志/724 summary 行/771 对 frames；§7 screenshots 158、layouts 648、frames 771 对（131+110+1+386+143）；report.md 验证段同步。
- 复核：`node .superworker/nodes/72298b84-b72f-4af2-8b01-5e9b5e7a191e/temp/validate-checklist.mjs` → exit 0（rows=131, byStatus 已测81/失败3/不可用47, traceRows=84, issueCount=0）；`temp/fix3-verify.mjs` → badCount=0, csv-summary mismatches=0, summary 724 行、checklist 段 84 行与 CSV 84 条 traced 全等。

## 11. fix-4 修订记录（对应 review-4.md，critical=0，minor=5）

- m1：fix-2 日志改为归档 `s04-fix2-20261228-1832.log`（源 `hypium_mcp_20261228_183208.log`，7752 行 974129 B，含 386 个动作与 Server shutdown）；s05 日志重拷完整源（`hypium_mcp_20261228_220332.log`，3019 行 392274 B，含 detector 尾部）；旧 2 行 s04 与截断 s05 备份于节点 `temp/fix4-old-logs/`；5 份日志与源 sha256 全等，§6/§7 与 report.md 验证段同步。
- m2：settings/remote/13 结果改为「AgentSettingsPage（Antigravity）有扩展与指令 Header（[500,802]）但为 quiet 行（inventory==null，无 onTap），未触发 AgentInventoryPage/AgentInstructionFilePage」，依据补 agent_settings_page.dart:379 与实测 layout。
- m3：interface/01 备注、summary 同行 note、§10 m2 指针统一改为 `settings-fix2-563-iface-quickpanel-items.frames.json`。
- m4：page/19（已安装插件 Toggle、页头「问 AI」）、page/22（网页版/打开网页版）、page/39（分享诊断包/保存到文件/让 AI 看诊断/自动故障分析）、page/40（原作者 links）、page/41（去充值/退出登录）结果与备注补「未点（原因）」。
- m5：`settings-fix2-692-usage-back.frames.json`（action 317 go_back，0 帧）与 summary 同行加 note（WebView 内返回未产生 Flutter 帧，317.sys.db 仅 20 条 DartIsolate::HandleMessage、0 条 GPURasterizer::Draw；#318 返回 215 帧覆盖转场）；§2/§6 与 report.md 写清 48 个 0 帧文件 = 47 不可用占位 + 1 fix-2 动作。
- 复核：`node .superworker/nodes/72298b84-b72f-4af2-8b01-5e9b5e7a191e/temp/validate-checklist.mjs` → exit 0（rows=131, byStatus 已测81/失败3/不可用47, traceRows=84, issueCount=0）。

## 12. 补测 B 修订记录（2026-12-30，verify-A §2.1 可达未测项；节点 9a623b90，批次 s06-20261230-1705）

- 范围：settings/page/06 个人偏好、settings/media/01 MediaServiceDetailPage、settings/media/02 MediaUrlSheet、settings/appearance/07 WallpaperEditorPage、settings/appearance/11 LaunchEditorPage、other/launch/01 LaunchEditorPage（other/launch/01 行在 `raw/features/checklist-features.csv/.md`，其余 5 行在 `raw/settings/checklist-settings.csv/.md`）。
- settings/page/06 个人偏好 → 已测（本机 host）：SSH 主机下隐藏（personalization_page.dart:24-25 canEditReplyPrefs = isLocal && guestFs!=null）；☰→当前主机→切换主机→本机（运行中）后 设置→AI→个性化 出现「关于你/个人偏好/未设置」行 → 个人偏好页（返回/标题/副标题「新对话会照这里的要求回答」/多行 TextInput/保存）。输入两行文本「用中文回答，先给结论再解释。\n回答尽量简短。」（系统粘贴授权弹窗点「粘贴」）→ 保存（action 68，17:48:41）→ 返回个性化页，个人偏好行副标题变为「用中文回答，先给结论再解释。」；重开个人偏好页文本仍在（settings-page-06-reopen.json）；清空→保存（17:49:38）→ 恢复「未设置」（settings-page-06-restored.json）。主逐帧 action 64（打开个人偏好页）：274 帧、build_p50 0.59ms、raster_p50 9.32ms、interval_p50 11.27ms、jank 57.14%；保存动作 action 68：271 帧（settings-page-06-save.frames.json）。「已保存」BriefNotice 按源码 brief_notice.dart 约 1s 自动消失，截图未捕获；「正在保存」瞬时未捕获、「没能保存」需失败场景未触发。
- settings/media/01、02 → 已测：图像与视频空态「这台主机还没有图像与视频插件」（settings-media-empty 00-media-empty.jpg/json）→ 点「在此主机上安装」→ 风险确认「「生图生视频」有风险特征：执行命令/联网/写工作区外的文件」→「仍然安装」→ 进度「正在启用/正在加载插件，这一步不能取消」→ 装上官方媒体插件 @ccch1mneyyy/dsh-media 0.4.0 → MediaSettingsHomePage（CachyOS@lsl · SSH，还没有服务）→ 添加服务 → 预设 sheet（火山方舟/阿里云百炼/千问/智谱/MiniMax/xAI/硅基流动/OpenAI/Gemini）→ 选「火山方舟 · 图片」→ MediaServiceDetailPage（action 34，17:27:07：API Key 未配置 DSH_MEDIA_ARK_API_KEY、复用密钥、开启开关、检查已保存配置、模型 Seedream 5.0 Pro/5.5、高级 API 根地址 https://ark.cn-beijing.volces.com / 服务商标识 ark / 凭据名 DSH_MEDIA_ARK_API_KEY / 服务 ID ark_image / 删除服务）；滚动到高级 → 点「API 根地址」→ MediaUrlSheet（action 36，17:28:21：URL 输入 https://ark.cn-beijing.volces.com、创建请求预览 POST .../api/v3/images/generations、恢复默认/完成/X）；点「恢复默认」（action 37）值不变、点 X 关闭（action 38，未保存）；点「检查已保存配置」（action 39）→ 弹窗「主机尚未报告已保存的密钥。…」→「完成」（action 40）。未改 API Key/高级参数（API 根地址 sheet 点恢复默认值不变、关闭未保存）；但「添加服务→火山方舟 · 图片」已在主机保存该服务行（id ark_image，无 API Key；r5c 重装后 MediaSettingsHomePage 仍见该服务行，settings-media-01-r5c-detail.json 显示「共用此密钥的服务：火山方舟 · 图片 (dsh-media/ark_image)」）；测后经 设置→能力→插件→@ccch1mneyyy/dsh-media 0.4.0→卸载（确认框「数据和设置会保留」）恢复空态（插件数 49，00-hub-verify.json 17:36；settings-media-restored-empty.jpg/json；服务配置随卸载保留）。主逐帧 action 34：242 帧、build_p50 0.56ms、raster_p50 8.35ms、interval_p50 11.19ms、jank 52.7%（边界帧差 1：263−20−242=1）；action 36：280 帧、build_p50 0.74ms、raster_p50 9.76ms、interval_p50 11.07ms、jank 46.59%。
- settings/appearance/07、11 与 other/launch/01 → 实测仍不可用（原因更新）：系统图片选择器能打开且有图可选（所有照片/选项/完成，预览页「仅可访问所选图片」），选图→完成返回 App 后自定义壁纸/启动画面仍未写入（壁纸/启动画面卡片仍为 AppIcons.addImage 空占位、默认选中，编辑行未出现，无 toast）；壁纸尝试 5 次（动作 7/8/9、10/11/12、13/14/15、16/17/18、26/27/28），启动画面尝试 1 次（动作 22/23/24）。根因：`launch/launch_import.dart:143-164` pick() 走 native platform.pick（插件 v2 pickFile/pickImage），`files.isEmpty → LaunchImportProblem.cancelled`；`wallpaper_section.dart:130-146`、`launch_screen_section.dart:53-73` cancelled → text=null（无 toast），且 stored/custom==null 时卡片只显示空占位（wallpaper_section.dart:227、launch_screen_section.dart:95-97）、onTap 仅在已存值时进编辑页（wallpaper_section.dart:215,225；launch_screen_section.dart:92,118）→ 判「不可用（Hypium 自动化下系统 PhotoPicker 返回空文件列表）」。三条行内按实际采集的逐帧记 frames（appearance/07 动作 7：283 帧、build_p50 2.61、raster_p50 9.16、interval_p50 11.12、jank 51.42；appearance/11 动作 22：282 帧、build_p50 3.15、raster_p50 9.49、interval_p50 11.11、jank 50.18，边界帧差 1；other/launch/01 动作 23：283 帧、build_p50 4.01、raster_p50 8.48、interval_p50 11.08、jank 47.52，边界帧差 1）；证据 `settings-appearance-07.jpg/json`（=00-wp-final-check.jpg / 00-cur3.json）、`settings-appearance-11.jpg/json`（=00-launch-after-done.jpg / 00-cur3.json）、`raw/features/screenshots/other-launch-01.jpg` + `layouts/other-launch-01.json`（=00-launch-picker-detail.jpg/json），过程证据 00-wallpaper-picker.jpg、00-wallpaper-chosen.jpg、00-picker3-preview.jpg、00-wallpaper-set.jpg、00-launch-picker-detail.jpg、00-launch-after-done.jpg 及对应 00-*.json。
- 计数：settings 已测 81→84、不可用 50→47（131 行不变）；settings-summary 721→727 行（+6）、frames 771→772 对（+page-06-save）；other-summary 50→51 行（+other/launch/01，不可用但带实际逐帧）；features/other 的 167 行清单与 103 已测/64 不可用状态计数不变（other/launch/01 仍为不可用）。
- 与既有口径的差异：appearance/07、11 与 other/launch/01 为「不可用」行但行内 frames>0（实际逐帧），不再按 0 帧占位；settings/frames 0 帧文件 51→46 个（47 条不可用中 45 条仍 frames=0 占位 + 1 条 fix-2 动作 0 帧；appearance/07、11 由占位改实际帧 2 条、media/01、media/02、page/06 改已测 3 条）；features/frames 0 帧文件 64→63 个（other/launch/01 由占位改实际帧 283 帧）。
- 复核：`node .superworker/nodes/9a623b90-edee-41c7-9a80-573b0d0efe6b/temp/r1/validate.mjs` → ISSUES 0（6 行 18 列、screenshot/layout/frames 文件存在、checklist frames 与 frames JSON 一致、per_frame.length==frames、intervals==frames−1、|begin−pipe−frames|≤1、MD 18 列）；CSV 行数 settings 131 / features 167、列头与 `raw/checklist-template.csv` 完全一致。

## 13. 补测 B r3 修订记录（2026-12-30 19:30~19:40，s10-20261230-1930；节点 9a623b90）

- 范围：settings/remote/13、settings/remote/14、settings/remote/19。过程映射 `temp/r3/ops.jsonl`，证据/归档 `raw/settings/{screenshots,layouts,frames,hypium-collect,logs}`（s10-20261230-1930，35 个动作，归档 `archive-s10-20261230-1930/<label>/<id>/<id>.sys.db`，`trace-sizes.txt` 含 sha256 与归档路径；日志 `logs/s10-20261230-1930.log`）。
- settings/remote/14 AgentInventoryPage → **已测**（原不可用）：打开 OpenCode Agent 会话（输入 `/login` 命令建立会话，非模型调用，action 20）→ 抽屉引擎配置→AgentsPage→OpenCode→AgentSettingsPage「扩展与指令」可用（MCP 1 个/技能与子代理 没有/指令文件 没有，action 24）→ 点「MCP 服务器」（action 27，274 帧，0.75/8.59/11.18/53.48）：AgentInventoryPage「MCP 服务器」列出「peers 连接中」+「这次对话里 OpenCode 加载的内容。」（行不可点：OpenCode 无 mcp toggle/reconnect）；点「技能与子代理」（action 29，281 帧）：空态「没有技能和子代理」；点「指令文件」（action 25，280 帧）：空态「没有指令文件」。第三方插件内容排除。
- settings/remote/13 AgentInstructionFilePage → **仍不可用**（原因更新）：OpenCode 的 AgentInventoryPage 指令文件为空（无文件行），无法进入 AgentInstructionFilePage；Antigravity 未登录（`/login` 提示「Antigravity 要求先登录。请在主机的 Agent 登录设置中认证，再重新打开会话。」）无法建立会话。依据 `settings-remote-13.jpg/.json`（=指令文件空态）、`ui/remote/agent_inventory_pages.dart`、`ui/remote/agent_instruction_file_page.dart`（标题/路径/保存/DiscardGuard，无「重置」按钮）；行内 frames 记指令文件空态动作 25（280 帧）。
- settings/remote/19 _AgentChannelSheet → **已测**（原不可用）：抽屉 Agent 引擎条选 Antigravity/OpenCode 后出现渠道胶囊「当前渠道：官方登录，点按切换」（agent_route_chip.dart）→ 点击打开 _AgentChannelSheet（action 3，270 帧，0.63/8.03/11.13/50.93；OpenCode 版 action 15，270 帧，0.61/8.01/11.14/52.04）：标题「Antigravity 走哪条路」/「OpenCode 走哪条路」；官方登录（OAuth）「使用中」·状态未知 + ✓（Antigravity）/「使用中」+「登录」按钮（OpenCode，未登录）；「添加渠道」；「管理与新增渠道 >」。只读记录，未切换渠道；未配置自定义/第三方渠道故列表为空，未见「重试/不支持」态（依据 agent_channel_sheet.dart）；build_pair_missing=1 已备注。
- 计数：settings 分组 已测 84→86 / 不可用 47→45 / 失败 0（131 行不变）；settings-summary 727→735 行（+8：remote-19、remote-19-oc、remote-14、remote-14-mcp/-skills/-instructions/-settings/-session）；`raw/settings/frames/settings-remote-13.frames.json` 由 0 帧占位替换为实际逐帧（280 帧，源 action 25）。
- 设备恢复：s10 结束已从 Antigravity/OpenCode 切回 DSH（原会话），drawer 关闭；键盘已收（action 12/66 等）；模型/思考未改动；未保存/未切换任何渠道与配置。

## 14. 补测 B r5/r5b：视频 B 加载态收口（2026-12-30 22:24~22:42；节点 9a623b90）

- 场景（用户视频 B）：设置→账号页「正在启动引擎 随后打开登录页」约 6s 加载态 → 约 6.0s 账号页 → 约 8.5s 补全账号信息。本批零发送、零模型调用，仅停/启本机引擎与切账号页，测后全部恢复。
- 过程与证据：`temp/r5/`（22:24~22:29，动作 1~19）与 `temp/r5b/`（22:33~22:42，动作 20~40），归档 `raw/settings/hypium-collect/archive-r5-videob/`（动作 18/19）与 `archive-r5b-videob/`（动作 20~40，含 `trace-sizes.txt` 与 `context.json`）；前一位探索遗留动作 41~47 归档 `archive-r5c-pre/`（不计入测量）。hypium-mcp 于 22:24:33 重启，action_id 从 1 重排（与旧 s02/s06 同号动作不同批次）。
- 复现链路：设置→本机引擎→停止→确认（action 25，engine-stop-confirm，271 帧 0.65/8.27/11.10/48.89%）→ 账号页「引擎未运行，登录时会自动启动」+「用 DeepSeek 账号登录」（action 32，account-signedout，269 帧 0.58/8.92/11.21/56.72%）→ 点「用 DeepSeek 账号登录」（action 33，login-click，242 帧 0.83/8.57/11.22/54.36%，interval_max 169.69ms）→ 出现加载态「正在启动引擎 随后打开登录页」+「取消登录」（22:28:41 布局仍为加载态，click 后 +7.7s；action 19，starting-engine，247 帧 0.89/8.51/11.16/54.07%，interval_max 165.45ms）→ 约 6~8s 后出现账号页（22:28:50 与 r5b 22:40:12 布局：薄荷冰水 189******13、充值/赠送余额 ¥0.00、已登录 DeepSeek 账号）。其余逐帧：enter-account（action 18，271 帧 0.59/9.69/11.24/57.78%）、account-stopped（action 29，260 帧 0.59/7.64/11.28/56.37%，引擎未运行时旧账号信息+「引擎未运行，启动后显示余额」）、autostart-restore（action 38，270 帧 1.06/7.96/11.16/52.42%，自动启动开关恢复 on）、return-chat（action 40，237 帧 0.64/12.61/12.67/98.31%，返回原会话）。
- 截图/布局：`raw/settings/screenshots/process-videoB-*.jpg` 与 `raw/settings/layouts/process-videoB-*.json` 共 15 组（account-stopped、account-signedout、enter-account、starting-engine、engine-stop-confirm、engine-stopped、login-click、account-loaded、loading-t3、autostart-off、autostart-restore、return-chat、settings-stopped、engine-running、chat-initial）；逐帧 `raw/settings/frames/process-videoB-*.frames.json/.jsonl` 8 对，已追加进 `raw/settings/frames/settings-summary.json`（735→743 行）。
- checklist：`settings/page/41` 操作记录/结果/备注补视频 B 加载态（加载态文案、时长、action_id、frames、读数、恢复）；`raw/settings/checklist-settings.csv/.md` 仍 131 行 18 列。
- 未做：未点「取消登录」（加载结束前无时机复采）；未捕获视频 5.5s 的「马上打开 DeepSeek 登录页」文案变化。
- 设备恢复：本机引擎重新启动、自动启动开关 on、host=SSH、原会话「排查 Magpie 缓存命中率与会话路由」、drawer 关闭、键盘收起（恢复证据见本轮报告与 `temp/r5c/`）；计数：settings-summary 743 行、settings/frames 786 对。


## 15. 补测 B r5c 按钮级补测（2026-12-30 23:09~23:26，hypium-mcp 23:06:20 重启后；节点 9a623b90）

- 范围：settings/media/01（MediaServiceDetailPage）、settings/remote/19（_AgentChannelSheet）按钮级补测；零发送、零模型调用、未改任何持久配置（临时开关/默认值均恢复，插件测后卸载）。过程与映射 `temp/r5c/`，证据/归档 `raw/settings/hypium-collect/archive-r5c-buttons/actions/{17..36,57..66}`（`trace-sizes.txt` 含 sha256）。
- **settings/media/01**（action 18~36，frames 17 条 `settings-media-01-*.frames.json`；r6 后主 frames 为 settings-media-01=action 34，r5c 的 action 21 另存 settings-media-01-reenter）：设置→图像与视频（空态）→「在此主机上安装」（action 19，280 帧，0.66/8.71/11.18/54.48%）→风险确认「仍然安装」（action 20，276 帧，2.00/8.88/11.14/51.27%）→装上 @ccch1mneyyy/dsh-media 0.4.0（重装后仍见 r1 添加服务时保存的「火山方舟 · 图片」服务行，无 API Key；r1 卸载时确认框「数据和设置会保留」）→点服务行进详情（action 21，270 帧，0.62/8.12/11.13/53.13%）→「API Key」行打开编辑 sheet（action 22，278 帧，0.76/10.29/11.14/54.15%：API Key 输入/完成禁用/关闭，未输入）→X 关闭（action 23，264 帧）→点「开启」行文字无效果（action 24，278 帧，像素对比页面无变化，需点右侧开关本体 (880,437)）→开关 关（action 26，255 帧，像素 灰(199,202,209)）→开关 开恢复（action 27，267 帧，像素 蓝(75,102,179)）→点模型行 Seedream 5.0 Pro（action 28，271 帧，无弹层/无变化）→滚动到高级（action 29，377 帧）→「服务商标识」sheet（action 30，273 帧：ark/恢复默认/完成/X）→恢复默认（action 31，266 帧）→X 关闭（action 32，252 帧）→「凭据名」sheet（action 33，277 帧：DSH_MEDIA_ARK_API_KEY/恢复默认/完成/X）→恢复默认（action 34，263 帧）→X 关闭（action 35，260 帧）→返回媒体首页（action 36，259 帧）。未点：删除服务（破坏性）、完成/保存（未改值）、复用密钥（行提示「同一服务商还没有其它服务」，不可点）、服务 ID（只读）。测后经 设置→能力→插件→@ccch1mneyyy/dsh-media→卸载（确认框「卸载」）恢复空态（插件数 51→50，来历与残留见本节末「媒体服务配置与插件数 49→50→51→50 来历/残留」）。
- **settings/remote/19**（action 57~66，frames 6 条 `settings-remote-19{,-channels,-channels-oc,-channels-all,-back,-close}.frames.json`；r6 后主 frames 为 settings-remote-19=action 3，r5c 的 action 59 另存 settings-remote-19-reenter）：抽屉→Antigravity→渠道胶囊「当前渠道：官方登录，点按切换」→_AgentChannelSheet（action 59，270 帧）→「管理与新增渠道」（action 60，280 帧，0.61/8.77/11.18/54.48%）→AgentChannelsPage（全部渠道/Antigravity/OpenCode 三 tab；官方登录（OAuth）「使用中」，自定义与第三方渠道空态；未点「添加渠道」「重试」：添加需外部 Key/重试无失败态）→OpenCode tab（action 61，275 帧）→全部渠道 tab（action 62，281 帧）→返回 sheet（action 63，282 帧）→关闭 sheet（action 64，280 帧）。测后切回 DSH 原会话（切回过程中的动作 65/66 落在 Antigravity 抽屉，未采集；随后未采集动作回到 DSH 会话「排查 Magpie 缓存命中率与会话路由」）。
- 设备恢复：本机引擎运行中、host=SSH、自动启动开关 on、原会话「排查 Magpie 缓存命中率与会话路由」、drawer 关、键盘收、媒体插件未安装（空态；主机仍保留 r1 的「火山方舟 · 图片」服务配置，见本节末说明）；恢复证据 `raw/settings/screenshots/process-r5c-restore.jpg`、`raw/settings/layouts/process-r5c-restore.json`。
- 计数：settings-summary 743→765 行（+22：media-01 17 条、remote-19 5 条）；settings/frames 786→808 对；checklist 行数/状态不变（131 行 18 列）。
- **媒体服务配置与插件数 49→50→51→50 来历/残留（fix-2 按 raw 与主机只读实况更正）**：① r1「添加服务→火山方舟 · 图片」即在主机保存服务行（id ark_image，无 API Key；r1 卸载确认框提示「数据和设置会保留」），故 r1 实际未改的只是 API Key/高级参数（服务行已保存）；r5c 重装后该服务行仍在（temp/r5c/s15-14-home.json 23:19「火山方舟 · 图片 / Seedream 5.0 Pro · Seedream 5.5 · 未配置 API Key」；raw/settings/layouts/settings-media-01-r5c-detail.json「共用此密钥的服务：火山方舟 · 图片 (dsh-media/ark_image)」；「复用密钥」行提示「同一服务商还没有其它服务」）；② 插件数 49（r1 卸载后 raw/settings/layouts/00-hub-verify.json 17:36；r2 19:04 仍 49，temp/r2/91-settings-scroll.json）→50（r5 22:25，temp/r5/03-settings-scroll.json；r5c 安装前 23:15，temp/r5c/s15-nav-settings2.json；+1 为 22:19 加入的 dsh-mode-switch「运行中切换模式/0.2.0」，r4 22:14 结束后、r5 22:24 开始前由插件管理器安装，非本节点操作；主机 ~/.dsh/profiles/desktop/.plugin-manager/logs/operation-BrhKj5 22:19）→51（r5c 安装 @ccch1mneyyy/dsh-media 后，s15-15-settings.json 23:20）→50（23:23 卸载后，s15-22-uninstall.json/s15-23-after-uninstall.json；raw 未再捕获卸载后设置主页计数）；③ 残留：媒体插件已卸载，但主机 ~/.dsh/profiles/desktop/cordis.patch.yml 仍保留 dsh-media 配置块（services: id ark_image / 火山方舟 · 图片 / enabled / provider ark / baseUrl https://ark.cn-beijing.volces.com，无 API Key），~/.dsh/media/dsh-media/budget 目录亦在（17:25），未清理（2026-12-31 00:25 只读复核主机实况）。

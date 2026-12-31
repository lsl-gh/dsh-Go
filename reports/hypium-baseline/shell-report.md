# Hypium MCP shell 分组测量报告（主壳/抽屉/会话列表/搜索/归档/工作区等壳层入口）

- 测量时间：2026-12-28 12:05 ~ 14:04（Asia/Shanghai；含 fix-1 补测 s05 13:53:51~14:03:39）；2026-12-30 18:03 ~ 19:23 r2 补测（s07/s08/s09）；设备 nova 14 Ultra（90Hz，屏幕常亮 sleeptime -1）；只通过 Hypium MCP 操作，坐标 0~1000 归一化。
- 源码只读参照：/home/lsl/dev/dsh-Go-main（perf/ohos-frame-smoothness，HEAD e9e650c），未改源码/测试/夹具/系统设置。
- 采集批次：s02（12:06:44~12:06:58 窗口动作 1~2 + 12:09:26 窗口动作 3~51；服务 12:33:44 重启）、s03（collect start 12:37:19 → stop 13:14:52、detector 完成 13:16:05，动作 2~103；服务 13:25 重启）、s04（13:25:54~13:26:49 窗口，动作 1~4，模型胶囊回读与最终恢复取证）、s05（fix-1 补测 13:53:51~14:03:39，动作 1~39，detector 完成 14:04:24）、r2：s07（18:03:03~18:28:54，动作 1~53，文件夹/管理文件夹）、s08（18:29:44~18:40:16，动作 54~71，本机引擎空态）、s09（18:41:57~19:09:00，动作 72~99，模型切换/合规发送尝试/SSH 主机表单）；hypium-mcp 19:14:52 重启，19:15 后恢复动作无 trace。
- 清单：raw/shell/checklist-shell.csv 与 checklist-shell.md（68 行 × 18 列，与 raw/checklist-template.csv 列一致）。

## 1. 覆盖统计

- 总计 68 条（drawer 26 / host 12 / calendar 2 / quickpanel 3 / mode 2 / pet 3 / onboarding 15 / workspace 5）。
- 已测 46；失败 0；不可用 22；未测 0（fix-1：quickpanel/01 由失败改为已测；A2 重测：pet/02 由失败改为已测；r2 2026-12-30：drawer/15 文件夹分组、drawer/24 管理文件夹 sheet 由不可用改为已测；drawer/22 补测本机引擎未运行/启动空态；drawer/19、drawer/26 仍不可用但保留合规尝试 trace 210/227 帧）。
- 有真实 trace 行 48 行（46 已测 + 2 不可用带帧 drawer/19、drawer/26）；0 帧占位 20 行；r2 后已测 46 行全部有主帧 trace（drawer/15 act16、drawer/24 act36、drawer/22 act64 替换旧主帧）。
- 节点级汇总：`raw/shell/frames/shell-summary.json` 48 行（48 条 checklist 有帧行）+ `fix1-summary.json` 24 行 = 72 行；`raw/shell/frames` 113 对 = 68 条 checklist 行（48 有帧 + 20 占位）+ 45 条补充/按钮级 frames。
- 逐帧校验（`temp/verify-final.py`）：48 条有帧行全部通过 per_frame.length==frames、intervals==frames-1、frame_gen_n==frames、|begin_frame_n-pipeline_full_n-frames|≤1；已测 46 条 frames=117~464，build 中位/最大 0.67/3.30、raster 8.50/25.14、interval 11.14/25.20、jank 中位 52.98%（≥90% 5、100% 3）；边界差 1 共 15 行（14 已测 + drawer/26）、build_pair_missing 5 行（drawer/10、drawer/15、drawer/24、host/06、host/08）；补充动作 45 条（fix1 24 + r2 s07~s09 21）均通过同一校验。
- fix-1 补测（s05，13:53:51~14:03:39，动作 1~39）：quickpanel/01 开关开启→面板打开→恢复关闭（失败→已测）；pet/01 单点/双击（连点三下受 Hypium 单动作工具限制未完成）；calendar/01 月份箭头点击（禁用无变化）；drawer/17 长按设置→设置搜索；host/09 编辑入口→编辑主机表单（未修改未保存）；模型/思考回读仍为 V4.1 Flash 1017 · 商汤小浣熊 + 极少，聊天页/drawer 关闭恢复。
- r2 补测（s07/s08/s09，2026-12-30 18:03~19:23）：drawer/15 文件夹分组（act16，124 帧，raster 25.14ms）、drawer/24 管理文件夹 sheet（act36，124 帧）、drawer/22 本机引擎未运行/启动空态（act64，127 帧）；drawer/19 重启后恢复条（act89，210 帧，不可用）、drawer/26 维护/安全模式条（act84，227 帧，不可用）；详见 §6~§7 与 checklist。

## 2. 逐项读数

> **补测 B r6 最新读数（46 条已测）**：build p50 中位 0.67ms（最大 3.30ms，drawer/02 与 calendar/01）、raster 9.96→8.50ms（最大 25.14ms，drawer/15）、interval 11.14ms（最大 25.20ms）、jank 中位 52.98%（≥90% 5 条、100% 3 条）；frames 117~464；有真实 trace 48 行（46 已测 + drawer/19、26 不可用带帧），0 帧占位 20 行；边界帧差 1 共 15 行、build_pair_missing 5 行。下表为逐项明细（含 r2 更新行）。

| 编号 | 页面/控件 | action_id | frames | build p50 (ms) | raster p50 (ms) | interval p50 (ms) | jank 90Hz (%) | 状态 | 结果 |
|---|---|---|---|---|---|---|---|---|---|
| shell/drawer/01 | 抽屉 | 3 | 149 | 1.09 | 21.18 | 21.23 | 100 | 已测 | 抽屉打开（筛选=全部；置顶/今天列表；底部身份栏） |
| shell/drawer/02 | 来过 N 天 | 4 | 146 | 3.3 | 21.39 | 21.49 | 99.31 | 已测 | 来过的日子 sheet（连续 12 天/本月 12/一共 12；2026年12月日历；过去一年 39 轮热力图；GitHub star 82,150） |
| shell/drawer/03 | 切换模式 | 7 | 281 | 0.63 | 8.5 | 11.07 | 44.64 | 已测 | 模式 sheet：工作/伙伴小屋/酒馆/切换到网页界面/启动时进入 |
| shell/drawer/04 | 新对话 | 15 | 269 | 1.05 | 9.86 | 11.15 | 53.73 | 已测 | 进入新对话页（模型默认 V4.1 Flash · WorkBuddy 最高；未发消息） |
| shell/drawer/05 | 搜索对话 | 19 | 239 | 0.84 | 6.85 | 11.34 | 56.72 | 已测 | 打开会话搜索页（搜索框、返回、剪贴板建议 done） |
| shell/drawer/06 | 鲸鱼娘 | 23 | 252 | 0.51 | 6.05 | 11.13 | 56.97 | 已测 | CompanionPage 鲸鱼娘（在发呆/蜂巢 0 个活跃群/聊天记录/小屋·记忆·交代·门廊·她） |
| shell/drawer/07 | 工作区切换器 | 27 | 273 | 0.61 | 10.25 | 11.08 | 46.69 | 已测 | 工作区 sheet（全部对话 97；6 个工作区；添加工作区/管理工作区） |
| shell/drawer/08 | 对话列表选项（…） | 35 | 274 | 0.58 | 7.81 | 11.05 | 46.52 | 已测 | DrawerViewSheet：排序 最近活动/创建时间、新建文件夹、已归档、多选 |
| shell/drawer/09 | 筛选条 | 41 | 279 | 0.81 | 4.22 | 11.13 | 52.16 | 已测 | 运行中→「没有运行中的对话」空态；待确认/未读 43/全部 切换正常 |
| shell/drawer/10 | 会话条目 | 17 | 275 | 0.71 | 10.47 | 11.11 | 49.27 | 已测 | 选中「排查 Magpie 缓存命中率与会话路由 (1)」并切换聊天页 |
| shell/drawer/11 | 会话长按菜单 | 49 | 444 | 0.63 | 8.65 | 11.13 | 52.37 | 已测 | 长按菜单：取消置顶/重命名/移到文件夹/分享/多选/归档/永久删除（禁用，提示这台主机不支持永久删除） |
| shell/drawer/12 | 重命名对话 | 50 | 269 | 1.05 | 4.54 | 11.15 | 53.73 | 已测 | 重命名对话对话框（当前名称输入、取消、保存） |
| shell/drawer/13 | 多选模式 | 46 | 278 | 0.63 | 4.14 | 11.11 | 50.18 | 已测 | 多选模式：全选/选择对话/完成，行左侧复选框 |
| shell/drawer/14 | 多选操作栏 | 47 | 278 | 0.64 | 4.27 | 11.11 | 49.46 | 已测 | 已选 1 个；取消置顶/移到文件夹/归档可用，删除禁用 |
| shell/drawer/15 | 文件夹分组 | 16 | 124 | 1.4 | 25.14 | 25.2 | 100 | 已测 | 文件夹头+文件夹行（🧪测试A）+展开显示「还没有对话」；编辑（改名/颜色/标记🧪）、长按动作单（新对话/编辑/删除文件夹）、移到文件夹/移出文件夹、文件夹内新对话（新对话页「文件夹：测试A改」chip）、删除文件夹（可撤销）均可用；测试文件夹已删除恢复 |
| shell/drawer/16 | 归档 | 39 | 259 | 0.74 | 7.07 | 11.14 | 53.49 | 已测 | 打开已归档会话页（列表+返回） |
| shell/drawer/17 | 身份栏 | 30 | 254 | 0.63 | 8.46 | 11.1 | 49.8 | 已测 | 身份栏：主机按钮→host sheet；全部功能→AllFeaturesPage（shell-drawer-17-allfeatures）；设置→SettingsScreen（shell-drawer-17-settings）；长按设置→设置搜索（s05 动作 30） |
| shell/drawer/18 | 账户入口/通知卡片 | — | 0 | — | — | — | — | 不可用 | 当前抽屉无 AccountNoticeCard/UsageUpgradeNotice 通知卡 |
| shell/drawer/19 | 重启后恢复条 | 89 | 210 | 3.01 | 14.26 | 14.29 | 100 | 不可用 | 未触发：SSH 主机经 dsh-desktop-attach 挂接运行中的桌面 Host（web.pid 20883 为 attach shim），重启托管 DSH 只重启 ~/.dsh-app-remote/ shim 不重启 Host；重启真实 Host 会终止当前流水线会话；本机 host 无合规模型未发送。已按 §5 合规发送 1 次（V4.1 Flash 1017 · 商汤小浣熊+极少，本轮 2 分 16 秒·5 步·1.96M tokens），恢复条仍未出现 |
| shell/drawer/20 | 安全模式条 / 根目录维护条 | — | 0 | — | — | — | — | 不可用 | 当前无安全模式条与根目录维护条 |
| shell/drawer/21 | Agent 引擎栏 | 101 | 277 | 0.62 | 9.99 | 11.05 | 45.65 | 已测 | 本机 host 的切换主机 sheet 显示「Agent 引擎」：DSH/Claude Agent/Codex/Antigravity，当前 DSH |
| shell/drawer/22 | 列表加载/错误/引擎未运行空态 | 64 | 278 | 0.69 | 4.38 | 11.1 | 49.1 | 已测 | 停本机引擎→切本机→「引擎未运行/启动后显示你的对话/启动引擎」；点启动引擎→运行中→「还没有对话/新对话会出现在这里」；切回 SSH 主机连接恢复、原会话恢复；远端「连不上/正在重新连接/立即重试」未触发（需断开 SSH 主机连接） |
| shell/drawer/23 | 新建/编辑文件夹 sheet | 36 | 261 | 0.9 | 9.13 | 11.15 | 56.54 | 已测 | 新建文件夹 sheet：名称输入、8 色、8 emoji、创建（禁用）、关闭 |
| shell/drawer/24 | 管理文件夹 sheet | 36 | 280 | 0.76 | 8.86 | 11.11 | 49.82 | 已测 | 两文件夹列表（图标/颜色/名称）、拖动排序（手柄拖动后顺序互换）、点击行进入编辑并重命名保存、关闭按钮可用；测试文件夹已删除恢复 |
| shell/drawer/25 | 抽屉视图设置 sheet | — | 0 | — | — | — | — | 不可用 | 当前 DrawerViewSheet 仅排序/新建文件夹/已归档/多选，无视图样式/显示项/完成 |
| shell/drawer/26 | 重启后恢复详情 sheet | 84 | 227 | 0.97 | 12.27 | 12.34 | 98.67 | 不可用 | 未触发：依赖 AutoResumeBanner；恢复条未出现故无法进入 AutoResumeSheet（等你选/这次/之前/都不用了/全部接着做/知道了 未逐按钮验证） |
| shell/host/01 | 切换主机 sheet | 3 | 278 | 0.67 | 8.49 | 11.1 | 49.46 | 已测 | 切换主机 sheet：本机(没有正常退出)/SSH 主机(已连接)/cachyos-x8664 远程(在线)/蜂巢 3 台设备 0 个 Agent/伙伴小屋/管理远程主机 |
| shell/host/02 | 本机条目 | 98 | 198 | 0.63 | 3.12 | 11.17 | 55.33 | 已测 | 切到本机 host（本机引擎运行中；无对话空态）；已切回 SSH |
| shell/host/03 | SSH 主机条目 | 18 | 279 | 0.68 | 4.07 | 11.12 | 50.72 | 已测 | 点当前 SSH 主机行→sheet 关闭，仍为 SSH 主机 |
| shell/host/04 | 远程主机条目 | 20 | 255 | 0.74 | 3.86 | 11.11 | 50 | 已测 | 切到远程主机 cachyos-x8664（Relay 中继；正在加载对话；工作区 shopgo） |
| shell/host/05 | 蜂巢入口 | 4 | 263 | 0.72 | 9.8 | 11.51 | 60.69 | 已测 | HivePage：3 台设备 · 0 个 Agent；你/本机/cachyos-x8664/SSH 主机；这里还没有 Agent |
| shell/host/06 | 伙伴小屋入口 | 7 | 261 | 0.6 | 5.93 | 11.15 | 54.62 | 已测 | CompanionPage 鲸鱼娘 |
| shell/host/07 | 管理远程主机 | 10 | 267 | 0.58 | 7.54 | 11.1 | 49.62 | 已测 | RemoteScreen：扫一扫连接电脑；DSH Remote cachyos-x8664 在线；SSH 主机已连接；添加 SSH 主机；返回/刷新主机列表/问AI |
| shell/host/08 | 网络详情 | 15 | 270 | 0.63 | 8.06 | 11.15 | 53.53 | 已测 | 网络详情 sheet：主机/连接方式 SSH/状态已连接/当前路径 SSH/连接耗时未测量/往返延迟 RTT 未测量 |
| shell/host/09 | 添加/编辑 SSH 主机表单 | 11 | 273 | 0.65 | 8.37 | 11.08 | 45.59 | 已测 | 添加 SSH 主机表单：名称/主机/用户名/端口/登录方式(密码\/私钥)/连接方式/实例管理/自动启动/启动命令/工作目录/测试连接/保存；编辑入口→编辑主机表单（s05 动作 35，270 帧，未修改未保存） |
| shell/host/10 | 主机指纹确认对话框 | — | 0 | — | — | — | — | 不可用 | 未触发（当前 SSH 主机已连接且指纹已确认） |
| shell/host/11 | 中继信任确认对话框 | — | 0 | — | — | — | — | 不可用 | 未触发（cachyos-x8664 中继主机在线且已信任） |
| shell/host/12 | 自建中继登录 sheet | — | 0 | — | — | — | — | 不可用 | 未触发（当前 SSH 主机已连接，无 relay 登录错误） |
| shell/calendar/01 | 来过的日子 sheet | 4 | 146 | 3.3 | 21.39 | 21.49 | 99.31 | 已测 | 来过的日子：连续 12 天/本月 12/一共 12；2026年12月日历（17~28 标记来过）；< > 月份箭头禁用（s05 动作 27/28 点击无变化） |
| shell/calendar/02 | 过去一年的对话（热力图） | 5 | 227 | 0.91 | 13.31 | 13.39 | 80.97 | 已测 | 过去一年的对话 39 轮；9~12 月热力图；最多的一天聊了 7 轮；少→多图例；GitHub star 82,150 |
| shell/quickpanel/01 | 快捷入口面板 | 10 | 256 | 1.08 | 16.49 | 16.57 | 100 | 已测 | 开启设置→界面→左滑快捷入口「左滑打开」后，聊天页右向左滑（850,500→150,500）打开快捷入口面板（信息/插件页签、会话统计、工作区/模型/思考深度/权限/计划模式、底部入口 插件/本机引擎/设置）；点「设置」进入设置页；测后开关已恢复关闭 |
| shell/quickpanel/02 | 设置搜索页 | 31 | 278 | 0.91 | 8.32 | 11.23 | 57.04 | 已测 | 设置搜索页：搜索设置输入、常用 深色模式/后台运行/权限/字号、返回 |
| shell/quickpanel/03 | 快捷入口条目配置 sheet | 43 | 281 | 0.56 | 10.31 | 11.11 | 49.64 | 已测 | 快捷入口条目配置 sheet：插件/本机引擎/设置(已勾选)/网页版/远程主机/搜索设置/全部功能，关闭 |
| shell/mode/01 | 模式 sheet | 7 | 281 | 0.63 | 8.5 | 11.07 | 44.64 | 已测 | 模式 sheet：工作/伙伴小屋/酒馆/切换到网页界面/启动时进入(工作/伙伴/酒馆) |
| shell/mode/02 | 切换到网页界面 | 8 | 117 | 0.4 | 1.95 | 12.05 | 72.41 | 已测 | 内嵌 WebView 网页界面（探索未至之境 预览版；左上鲸鱼/菜单；选择工作区） |
| shell/pet/01 | 宠物浮层 | 53 | 464 | 0.72 | 10.49 | 11.08 | 46.22 | 已测 | 宠物浮层可见（聊天页左下，鲸娘动画）；fix-1 单点(180,700)/双击(184,707) 无菜单与跳转（s05 动作 23/24） |
| shell/pet/02 | 宠物菜单 | 1 | 440 | 0.68 | 8.32 | 11.19 | 55.58 | 已测 | 已测：long_click(596,710) 弹出宠物菜单（鲸娘）：换宠物 / 藏起来 1 小时 / 宠物设置 |
| shell/pet/03 | 宠物选择器 | 62 | 274 | 0.67 | 9.07 | 11.15 | 53.11 | 已测 | PetSettingsPage：PetPicker（Deepy 小鲸鱼/鲸娘/小粉鱼/不显示/导入/让 AI 做一只宠物/创意工坊）+ 大小 |
| shell/onboarding/01 | 欢迎页 | — | 0 | — | — | — | — | 不可用 | 不可达：onboarding 已完成，移动端无重新打开安装向导入口 |
| shell/onboarding/02 | 运行位置选择 | — | 0 | — | — | — | — | 不可用 | 不可达：onboarding 已完成，移动端无重新打开入口 |
| shell/onboarding/03 | 连接 DeepSeek | — | 0 | — | — | — | — | 不可用 | 不可达：ConnectPage 仅在首启/本机安装流程内 |
| shell/onboarding/04 | API Key 页 | 88 | 278 | 0.81 | 9.16 | 11.19 | 54.87 | 已测 | ApiKeyPage(onboarding:false)：输入 API Key/费用由开放平台按量结算/加密保存在本机/粘贴/获取 API Key/保存(禁用) |
| shell/onboarding/05 | 本机运行环境安装页 | — | 0 | — | — | — | — | 不可用 | 未出现安装页：本机引擎已安装并运行，点本机直接切换 host |
| shell/onboarding/06 | 运行环境准备页 | — | 0 | — | — | — | — | 不可用 | 不可达：首启 onboarding 流程内 |
| shell/onboarding/07 | 外观步骤 | — | 0 | — | — | — | — | 不可用 | 不可达：AppearanceStepPage 仅 onboarding_flow 调用 |
| shell/onboarding/08 | 精简步骤 | — | 0 | — | — | — | — | 不可用 | 不可达：SlimStepPage 仅 onboarding_flow 调用 |
| shell/onboarding/09 | 访问权限引导 | — | 0 | — | — | — | — | 不可用 | 不可达：AccessStepPage 仅 onboarding_flow；设置→系统权限页已拍（非该页） |
| shell/onboarding/10 | 权限汇总页 | — | 0 | — | — | — | — | 不可用 | 不可达：AccessSummaryPage 仅 onboarding AccessStep 内 |
| shell/onboarding/11 | 官方渠道页 | — | 0 | — | — | — | — | 不可用 | 不可达：OfficialChannelsPage 仅 onboarding_flow 调用 |
| shell/onboarding/12 | 手机操控确认方式 sheet | — | 0 | — | — | — | — | 不可用 | 不可达：PhoneModeSheet 仅首次开启手机操控披露后弹出 |
| shell/onboarding/13 | 安全模式修复卡 | — | 0 | — | — | — | — | 不可用 | 当前无安全模式修复卡（聊天页正常） |
| shell/onboarding/14 | 引擎失败卡 | — | 0 | — | — | — | — | 不可用 | 当前无引擎失败卡（聊天页正常，SSH 已连接） |
| shell/onboarding/15 | 准备就绪状态 sheet | — | 0 | — | — | — | — | 不可用 | 不可达：SetupStatusSheet 仅 RuntimeSetupPage 安装完成后 |
| shell/workspace/01 | 工作区页 | 71 | 270 | 0.49 | 10.53 | 11.13 | 51.67 | 已测 | 工作区页：6 个工作区（mingli/在CachyOS优化永结无间延迟/精研命理/shopgo/PinNotePlayer/默认工作区）+ 添加工作区 |
| shell/workspace/02 | 工作区切换下拉 | 27 | 273 | 0.61 | 10.25 | 11.08 | 46.69 | 已测 | 工作区 sheet：全部对话 97 + 工作区列表 + 添加/管理工作区 |
| shell/workspace/03 | 选择文件夹位置 sheet | 29 | 264 | 0.52 | 7.58 | 11.14 | 52.85 | 已测 | 添加工作区 sheet：位置 主目录/默认工作目录/输入路径/关闭 |
| shell/workspace/04 | 目录浏览页 | 30 | 279 | 0.6 | 9.4 | 11.22 | 54.32 | 已测 | 选择文件夹页（SSH 主机）：提示「这台主机不能在这里浏览文件夹」；输入路径/返回/添加(禁用) |
| shell/workspace/05 | 工作区分组选择 sheet | 73 | 280 | 0.5 | 10.09 | 11.14 | 53.41 | 已测 | 分组 sheet：未分组（已选）/新建分组/关闭 |

> 说明：§3 及以下为各轮历史日志（含 fix-1 与 r2 细节），最新计数与读数以顶部 §1~§2 与最新 checklist 为准。

## 3. 失败 / 不可用 / 未测摘要

### 失败（0）

- **shell/pet/02 宠物菜单（A2 改判已测）**：原两次 long_click (138,505)/(160,490) 打偏（宠物 bbox 归一化 x61~233、y744~819 的旧实测中心约 147,781；本轮实测 bbox 像素 x704-812、y1976-2088 → 中心 (596,710)）。A2 重测 19:46:24 long_click(596,710) 弹出宠物菜单：鲸娘 / 换宠物 / 藏起来 1 小时 / 宠物设置（action 1，440 帧，build p50 0.68、raster 8.32、interval 11.19、jank 55.58；源码 ui/pets/pet_stage.dart:1118 onLongPress:_menu、ui/pets/pet_menu.dart:47）；原 action 54 旧值作废。

### fix-1 补测结果（s05 批次，13:53:51~14:03:39，动作 1~39）

- **shell/quickpanel/01 快捷入口面板（已测）**：初始开关为关（s05 动作 4/6 界面布局无 checked）；动作 7 开启「左滑打开」（checked:true，24-shell-fix1-switch-on.jpg/json）→ 动作 10 swipe(850,500→150,500) 打开快捷入口面板（信息/插件页签、会话统计、工作区/模型/思考深度/权限/计划模式、底部入口 插件/本机引擎/设置；shell-quickpanel-01.jpg/json）→ 动作 11 点面板入口「设置」进入设置页（shell-quickpanel-01-entry-settings.frames.json）→ 动作 20 关闭开关（checked 消失，25-shell-fix1-switch-off.jpg/json）→ 动作 21/22 返回聊天页。原失败尝试（s03 动作 51，右缘 990,500 起滑命中系统侧边栏）保留为 shell-quickpanel-01-system-sidebar.jpg/json 与 shell-quickpanel-01-attempt1.frames.json（273 帧）。
- **shell/pet/01 宠物浮层**：动作 23 click(180,700) 单点（215 帧，shell-pet-01-tap.*）、动作 24 double_click(184,707) 双击（213 帧，shell-pet-01-doubletap.*），均无菜单/页面跳转；连点三下（pet_stage.dart 3 击/1100ms）因 Hypium 无三击工具、每次动作 trace 约 5s 未完成（客观限制，如实记录）。
- **shell/calendar/01 来过的日子**：动作 27 click(748,327) 上个月、动作 28 click(876,328) 下个月，均无变化；当前仅 2026-12 数据（最早=当前=最新），源码 visit_calendar.dart back/on 条件禁用；证据 shell-calendar-01-prev/next.*，frames 145/150。
- **shell/drawer/17 身份栏**：动作 30 long_click(757,922) 长按设置 → 设置搜索页（449 帧，shell-drawer-17-longpress.*）；返回动作 31 回聊天页。
- **shell/host/09 编辑入口**：动作 35 click(884,852) 点 SSH 行编辑图标 → 编辑主机表单（270 帧，shell-host-09-edit.*）；字段预填，未修改未保存，动作 36/37 返回聊天页。

### r2 补测结果（2026-12-30，s07/s08/s09 批次，18:03:03~19:09:00，动作 1~99）

- **shell/drawer/15 文件夹分组（已测）**：新建文件夹「测试A」（颜色2/🧪）→ 抽屉出现「文件夹」分组（文件夹头 + 文件夹行 + 展开「还没有对话」）→ 点文件夹头折叠/展开 → 长按动作单（新对话/编辑/删除文件夹）→ 编辑改名「测试A改」+颜色3 保存 → 会话长按「移到文件夹」→ 归入后显示「1 个对话」→「移到其他文件夹」→「移出文件夹」→ 文件夹「新对话」进入新对话页（顶部 chip「文件夹：测试A改」）→ 删除两个测试文件夹并清空。主帧动作 16（点文件夹头 18:10:10，124 帧，build 1.4/raster 25.14/interval 25.2/jank 100）；补充帧 shell-drawer-15-create(act11,271 帧)/-actionsheet(act17,409)/-edit(act23,270)/-move(act26,277)/-moveout(act29,279)/-newchat(act45,269)/-delete(act50,280)。证据 shell-drawer-15.jpg/json（18:09 重开抽屉，含文件夹头+🧪测试A）、-actionsheet/-edit/-move/-newchat 等。注意：抽屉内截图需关闭重开才刷新（旧帧缓存），展开态以 layout（shell-drawer-15-expanded.json，12-folder-expanded.json）为准。
- **shell/drawer/24 管理文件夹 sheet（已测）**：对话列表 … 在存在文件夹后出现「管理文件夹」；打开后列出两个文件夹（图标/颜色/名称 + 拖动排序手柄）→ drag(857,845→857,935) 顺序互换 → 点行进入编辑改名「测试B改」保存 → 「关闭」。主帧动作 36（18:17:51，280 帧，build 0.76/raster 8.86/interval 11.11/jank 49.82）；拖动排序动作 37（551 帧）；重命名动作 42（274 帧）；证据 shell-drawer-24.jpg/json（29/30/33 系列）。sheet 无「完成」文案，关闭按钮为「关闭」。
- **shell/drawer/22 列表加载/错误/引擎未运行空态（已测，部分态未触发）**：设置→主机→本机引擎→停止（确认）→切主机到本机→抽屉空态「引擎未运行 / 启动后显示你的对话 / 启动引擎」→ 关闭重开抽屉刷新截图 → 点「启动引擎」→ 本机运行中 → 抽屉「还没有对话 / 新对话会出现在这里」→ 切回 SSH 主机（已连接）→ 原会话恢复。主帧动作 64（切本机→引擎未运行空态 18:34:39，278 帧，build 0.69/raster 4.38/interval 11.1/jank 49.1）；重开抽屉动作 66（278 帧）、启动引擎动作 67（93 帧）、运行中空态动作 68（247 帧）、切回 SSH 动作 70（78 帧）；证据 shell-drawer-22.jpg/json（61-local-empty-reopen）、shell-drawer-22-engine-stopped/-running。未触发：远端「连不上「{name}」/正在重新连接/立即重试/连接后显示这台主机上的对话」（需断开 SSH 主机连接，超出可逆约束）；「引擎正在启动」瞬时态未捕获（本机引擎 <2s 启动）。
- **shell/drawer/19 重启后恢复条（不可用/未触发）**：触发条件（state/auto_resume_state.dart、sessions_drawer.dart:219、dsh_client session_auto_resume_api.dart、app.asar @deepseek-ai/dsh-session-auto-resume 文档）＝ Host 重启且重启前有未完成回合；该 bundle 为可选实验插件（OPTIONAL_BUNDLES，默认关；桌面 profile 已启用）。SSH 主机侧：~/.dsh-app-remote/web.cmd=/home/lsl/.local/bin/dsh-desktop-attach，web.pid 20883 为 attach shim，shim 仅打印并挂接运行中的桌面 Host（127.0.0.1:36589），remote_bootstrap.dart 注释「stop() and forceRestart only manage ~/.dsh-app-remote/」——「重启托管 DSH」只重启 shim，不重启 Host，不会产生恢复运行；重启真实桌面 Host 会终止当前 superworker 流水线（lead 与子代理运行于其中），禁止。本机 host 侧：Magpie 渠道仅「Wb Flash · Routing Group / V4.1 Flash · Routing Group」，无 §5 要求的「V4.1 Flash 1017 · 商汤小浣熊」，不得发送。已按 §5 合规发送 1 次（见 §4），发送后 18:59:42 抽屉显示会话「正在运行」，19:01:20 本轮结束（2 分 16 秒·5 步·1.96M tokens），无 Host 重启窗口，恢复条未出现（19:23 抽屉顶部无恢复条证据 shell-drawer-19-drawer-nobanner.jpg/json）。
- **shell/drawer/26 重启后恢复详情 sheet（不可用/未触发）**：依赖 AutoResumeBanner；恢复条未出现故无法进入 AutoResumeSheet，控件（等你选/这次/之前/都不用了/全部接着做/知道了）未逐按钮验证。

### 不可用（22）

- 抽屉（5）：drawer/18 账户入口/通知卡片、drawer/19 重启后恢复条、drawer/20 安全模式条/根目录维护条、drawer/25 抽屉视图设置 sheet、drawer/26 重启后恢复详情 sheet。依据：无通知卡/恢复条/安全模式条/维护条；DrawerViewSheet 实测仅排序/新建文件夹/已归档/多选（存在文件夹时多「管理文件夹」）；恢复条依赖 Host 重启（见 r2 补测结果）；未改设置（快捷入口「左滑打开」开关测后已恢复关闭；r2 仅新建并删除自建测试文件夹，测试会话发送 1 次已记录）。证据复用 shell-drawer-01/08/19/26 截图与 layout。
- 主机（3）：host/10 主机指纹确认对话框、host/11 中继信任确认对话框、host/12 自建中继登录 sheet。依据：当前 SSH 已连接且指纹已确认、cachyos-x8664 中继在线已信任、无 relay 登录错误；源码 remote_screen.dart:428-486、host_key_dialog.dart。证据复用 shell-host-01/04/07。
- Onboarding（14）：onboarding/01 欢迎页、02 运行位置选择、03 连接 DeepSeek、05 本机运行环境安装页、06 运行环境准备页、07 外观步骤、08 精简步骤、09 访问权限引导、10 权限汇总页、11 官方渠道页、12 手机操控确认方式 sheet、13 安全模式修复卡、14 引擎失败卡、15 准备就绪状态 sheet。依据：onboarding 已完成，移动端无「重新打开安装向导」入口（仅桌面 desktop_layout_state.dart），各页仅 onboarding_flow.dart 内调用（root_gate.dart 首启渲染）；本机引擎已安装（点击本机直接切换 host，无安装页）；安全模式/引擎失败/手机操控首次披露条件未触发。证据复用设置页（shell-drawer-17-settings）、系统权限页（shell-onboarding-09）、host sheet（shell-host-02）、聊天页（shell-pet-01）。

### 未测（0）

无。

## 4. 模型确认与发送流程

- 本节点未发送任何消息、未触发模型调用；所有入口（新对话、API Key、设置、账号等）均未点发送/保存。
- 模型/思考深度回读（s04，13:26）：动作 1 click 输入框(500,926) 聚焦 → 胶囊语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（raw/shell/screenshots/22-shell-model-check.jpg、layouts/22-shell-model-check.json）；动作 2 打开模型 sheet（23-shell-model-sheet.jpg/json）；动作 3 点关闭(500,88)；动作 4 go_back 收键盘。模型/思考全程未切换，保持原值。
- 模型/思考深度回读（fix-1，s05 14:03）：动作 38 click 输入框(500,926) 聚焦 → 胶囊语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（raw/shell/screenshots/26-shell-fix1-model-check.jpg、layouts/26-shell-fix1-model-check.json）；动作 39 go_back 收键盘（27-shell-fix1-final.jpg/json）。全程未发送消息、未切换模型/思考。
- r2 合规发送（2026-12-30，s09）：聊天页输入框聚焦（动作 72）→ 原胶囊为「V4.1 Flash 1017，思考深度低」（华为 CodeGenie 渠道）→ 模型 sheet 切渠道 Magpie → 选「V4.1 Flash 1017 · 商汤小浣熊」（动作 80，18:49:16）→ 滚动到底部选思考深度「极少」（动作 84，18:53:06）→ 关闭 sheet 后胶囊回读「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」（shell-drawer-19-capsule.jpg/json，86-message-typed，含待发送文本）→ 输入「请依次运行两条命令：sleep 60 和 sleep 60，前一条结束后再运行下一条，全部结束后回复 ok。」（动作 87）→ 粘贴确认（动作 88）→ 发送（动作 89，18:59:08）→ 本轮 18:59:17→19:01:20，4 次工具调用，2 分 16 秒·5 步·1.96M tokens（shell-drawer-19-round*.json；102-final-state）→ 模型/思考保持该值未再改。发送前 capsule 证据：shell-drawer-19-capsule.jpg/json、shell-drawer-19-model-magpie.jpg/json、shell-drawer-19-model-depth.jpg/json。
- 需说明的副作用：13:07:28 在 设置→账号 页面误点「用 DeepSeek 账号登录」（当时坐标 500,480 命中登录按钮而非 API Key 行），应用自动启动本机引擎并完成 DeepSeek 账号登录（账号「薄荷冰水」），13:07:54 点取消登录已无法回退；按约束未执行退出登录，仅记录该入口（账号页「退出登录」）。本机引擎因此由「没有正常退出」变为「运行中」，host sheet 出现 Agent 引擎栏（drawer/21 证据）。指挥者裁定（fix-1）：不执行退出登录（约束禁止不可逆操作），保持现状并在本报告与 run 记录如实说明。

## 5. 设备恢复证据

- 结束状态（fix-1：14:03，s05 动作 39 后）：聊天页「排查 Magpie 缓存命中率与会话路由 (1) · SSH · 默认工作区」、drawer 关闭、键盘收起；证据 raw/shell/screenshots/27-shell-fix1-final.jpg、layouts/27-shell-fix1-final.json（原 s04 结束证据 21-shell-final.jpg/json 保留）。
- 模型/思考原值回读：见 §4（1017 + 极少；s05 动作 38 回读）。左滑快捷入口开关：fix-1 测前为关、测后恢复关（24/25-shell-fix1-switch-*.jpg/json）；抽屉筛选回到「全部」，未改其他设置项，未创建/删除文件夹或工作区，未保存重命名/API Key/SSH 主机（编辑主机表单未修改未保存）。
- r2 结束状态（2026-12-30 19:23）：原会话「排查 Magpie 缓存命中率与会话路由 · SSH · 默认工作区」、已连接、drawer 关闭、键盘收起、本机引擎运行中（停止→启动恢复）、host=SSH；证据 shell-restore-final.jpg/json（104-restore-final）、shell-drawer-19-drawer-nobanner.jpg/json。r2 副作用：自建测试文件夹「测试A改/测试B改」已删除（抽屉回到无文件夹）；原会话新增 1 轮合规测试消息（见 §4）；会话模型/思考由「V4.1 Flash 1017 低（华为 CodeGenie）」改为「V4.1 Flash 1017 · 商汤小浣熊 + 极少」（§5 要求，未改回）。
- 额外状态变化：账号已登录（见 §4），本机引擎运行中（SSH 主机仍为当前主机，已切回并恢复原会话）。

## 6. 采集归档与数据完整性

- 采集窗口：s02 含两窗口：12:06:44 start → 12:06:58 stop（动作 1~2）与 12:09:26 start → 服务 12:33:44 重启（旧进程采集结束、未调用 stop；动作 3~51），已用 12:06/12:09 日志与 context.json 确认归属，重启后 generate_report 仍成功预处理 1~51；s03 collect start 12:37:19 → stop 13:14:52（detector 完成 13:16:05，动作 2~103）；s04 13:25:54 start → 13:26:49 stop（动作 1~4）；s05 13:53:51 start → 14:03:39 stop（detector 完成 14:04:24，动作 1~39）。generate_report 四次均成功：耗时 54.3s / 55.0s / 24.9s / 38s；stability.json 7 项全 0、LOGs 空；detect_result.json 条目 164 / 164 / 65 / 100。
- 逐帧命令：node reports/hypium-baseline/tools/frame-metrics.mjs /home/lsl/.local/share/hypium-mcp/output/<id>/<id>.sys.db --label <label> --out <frames.json> --jsonl <frames.jsonl>；s02 51 个、s03 102 个、s04 4 个、s05 39 个动作全部成功；checklist 44 行 frames 文件来自各自主帧（quickpanel/01 取 s05 动作 10）；补充动作 8 个 frames 文件（shell-quickpanel-01-attempt1 / entry-settings、shell-pet-01-tap / doubletap、shell-calendar-01-prev-month / next-month、shell-drawer-17-longpress、shell-host-09-edit）；24 条不可用行为 frames=0 占位文件（schema 统一为 hypium-baseline/frame-metrics/v1）。
- frames 元数据（fix-1）：44 条主帧 frames.json 的 label 统一为 checklist 编号去斜杠（如 shell-drawer-01），source.db_path 更新为归档路径 /home/lsl/.local/share/hypium-mcp/output/archive-s0X/<id>/<id>.sys.db（原路径保留在 source.original_db_path）；24 条占位 schema 统一为 hypium-baseline/frame-metrics/v1；shell-summary.json 44 行含 batch/action_id/files 路径。
- 归档：raw/shell/hypium-collect/s02-20261228-1209（51 context + stability + detect + trace-sizes）、s03-20261228-1233（102 context + 3）、s04-20261228-1325（4 context + 3）、s05-20261228-1353（39 context + 3）；logs/s02-20261228-1209.log、s03-20261228-1233.log、s04-20261228-1325.log、s05-20261228-1353.log；大 .sys/.sys.db 保留在 /home/lsl/.local/share/hypium-mcp/output/archive-s02|archive-s03|archive-s04|archive-s05，路径与大小记录在各 trace-sizes.txt。A2 重测（2026-12-29 19:46，hypium-mcp 重启后 action_id=1）新 trace 归档于 /home/lsl/.local/share/hypium-mcp/output/archive-shell-a1/1/1.sys.db（sha 4b61b25e…，29,203,328 B）与 raw/shell/hypium-collect/archive-shell-a1/1/1.sys.db；原 pet/02 action 54 旧 trace 作废。
- r2 采集（2026-12-30）：s07 18:03:03 start → 18:28:54 stop（动作 1~53）；s08 18:29:44 start → 18:40:16 stop（动作 54~71）；s09 18:41:57 start → 19:09:00 窗口动作 72~99（hypium-mcp 19:14:52 重启后无采集，19:15 后恢复动作无 trace）。三个批次均未调用 generate_report，改由 trace_streamer_linux 逐个将 .sys 转 .sys.db（1~99，耗时 ~1s/个）再 frame-metrics.mjs 输出到 temp/r2/frames-all/；主帧/补充帧已复制到 raw/shell/frames/（shell-drawer-15/-15-create/-15-actionsheet/-15-edit/-15-move/-15-moveout/-15-newchat/-15-delete、-24/-24-reorder/-24-rename、-22/-22-reopen/-22-start/-22-running/-22-backssh、-19、-26）。归档：raw/shell/hypium-collect/archive-s07-20261230-1803（1~53）、archive-s08-20261230-1829（54~71）、archive-s09-20261230-1842（72~99），各含 <id>/<id>.sys.db、context-<id>.json、trace-sizes.txt（大小+sha256）；原始 .sys/.sys.db 仍在 /home/lsl/.local/share/hypium-mcp/output/1..99（注意后续采集会从 1 重新覆盖）。
- 过程物：节点 temp/ops.jsonl、ops-with-ids.jsonl、fix1-s05-ops.jsonl、frames-s02|s03|s04|s05/、fix1-*.jpg/json、build-checklist.mjs、validate-checklist.mjs、fix1-update-frames.mjs、fix1-validate-all.mjs、fix1-add-original-path.py、checklist-validation.json、host02-switched.json、about-page.json 等（首行注明用途的脚本为 build-checklist.mjs、validate-checklist.mjs、fix1-update-frames.mjs、fix1-validate-all.mjs、fix1-add-original-path.py）。

## 7. 产物清单

- reports/hypium-baseline/shell-report.md（本文件）
- reports/hypium-baseline/raw/shell/checklist-shell.csv、checklist-shell.md（68 行；r2 后 46 已测 / 0 失败 / 22 不可用 / 0 未测）
- reports/hypium-baseline/raw/shell/screenshots/（shell-*.jpg 68 行证据 + fix-1 补充 shell-*-tap/doubletap/prev/next/longpress/edit/system-sidebar + 流程级 20~27-shell-*）
- reports/hypium-baseline/raw/shell/layouts/（对应 68 行 layout + fix-1 补充 + 流程级）
- reports/hypium-baseline/raw/shell/frames/（113 对 = 68 条 checklist 行主帧/占位 + 45 条补充/按钮级/流程级，含 37/38 2 对、fix1-* 22 对、r2 19 对 + shell-summary.json 48 行 + fix1-summary.json 24 行）
- reports/hypium-baseline/raw/shell/hypium-collect/（s02~s05 批次 + fix1/37/38 样例 + archive-shell-a1 + archive-s07/s08/s09-*）、logs/（s02~s05 日志 + fix1 日志 + 既有样例）
- .superworker/nodes/a61c2008-78ea-4e07-921c-707889d2540e/report.md（节点报告）、fix-1.md（本轮修复回执）
- r2 补充（2026-12-30）：screenshots/shell-drawer-15*.jpg、shell-drawer-24*.jpg、shell-drawer-22*.jpg、shell-drawer-19-capsule/-model-magpie/-model-depth/-drawer-nobanner.jpg、shell-drawer-26.jpg、shell-restore-final.jpg；layouts/ 同名 .json 及 shell-drawer-15-expanded.json、shell-drawer-19-round*.json；frames/ 上述 19 个 frames.json+jsonl；hypium-collect/archive-s07|s08|s09-*；节点 temp/r2/（过程图与 frames-all）。

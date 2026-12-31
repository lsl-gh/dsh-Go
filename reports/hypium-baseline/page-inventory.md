# DSH Go 全页面/按钮清单（Hypium MCP 基线测量唯一清单）

- 依据：源码 /home/lsl/dev/dsh-Go-main/app/lib（分支 perf/ohos-frame-smoothness，HEAD e9e650c，只读）+ 设备 nova 14 Ultra（MRT-AL10，hdc 192.168.1.130:5555，90Hz，1272×2860）+ 2026-12-27 17:38~17:45、18:15~18:19 实测（fix4，HAP sha256 5be22725…）。
- 测量起点：聊天页「排查 Magpie 缓存命中率与会话路由 (1) · SSH · 默认工作区」（drawer 关闭、已连接，见 raw/shell/screenshots/01-chat-initial.jpg、16-final-state.jpg）。本清单全部入口路径均从该聊天页起。
- 稳定编号：`<group>/<subgroup>/<序号>`；group ∈ session / shell / settings / features；归属不明或跨组入口列入 other（见 §5）。全部条目均为三段编号。
- **范围边界（强制，用户 2026-12-27 更新）**：只测 DSH Go 原生应用界面与 DSH Go 内置/官方插件页面；**第三方插件页面明确排除、不测、不建 checklist 行、不采集逐帧数据**——包括用户/市场额外安装的第三方插件提供的面板（plugin-panel）、离线插件画布（plugin-canvas / NativeCanvasPage / _NativeCanvasSheet）、插件设置页内容（PluginConfigPage 中由第三方插件声明或运行的部分）、聊天插件 sheet 中第三方插件提供的项、composer capsule「来自「{plugin}」」、快捷入口中「来自「{plugin}」」的第三方入口、对话详情插件 tab 中第三方插件面板。内置/官方插件与宿主自带容器（插件管理、插件市场、插件清单、连接器与 MCP、官方连接器登录、内置插件包 BundleSheet、官方插件的设置/面板）照测；混合页面只测内置部分，第三方内容在备注标注「排除」。清单中 features/plugin-panel/01、features/plugin-canvas/01、features/plugins/20、features/plugins/21 已标注「排除（第三方插件页面，不测）」。**官方内嵌 WebView 页面（非原生内容）**：DSH Go 官方内嵌网页（features/catalog/24 web、settings/remote/17 RemoteWebPage、shell/mode/02 切换到网页界面、settings/page/31 本机引擎「网页版」按钮，以及 session/chat/57 DshAppPage 小应用全屏）**保留在清单中**并标注「内嵌 WebView（非原生内容）」；只测量其原生壳层入口/打开关闭动画帧指标，不测网页内部渲染。
- **逐帧数据（强制，用户 2026-12-27 更新）**：本清单每一条页面/子页/抽屉/弹层/sheet/对话框/菜单/标签页/设置项/按钮/可点击控件，测量时都必须按 protocol §8 采集逐帧数据并落盘 `raw/<group>/frames/<编号去斜杠>.frames.json` + `.frames.jsonl`：页面行至少 1 条页面进入/转场/滚动动画 trace，按钮/控件行至少 1 条该控件触发动画 trace；字段至少含 frames（帧数）、build（UI 线程 Animator::BeginFrame 帧生成时间）、raster（GPURasterizer::Draw 帧生成时间及 flush 等阶段）、frame_interval / jank（相邻帧间距与超预算占比）。**可达但无动画、禁用或无响应的条目必须在采集窗口内操作并采集 trace，记 frames=0 与依据（截图/layout/源码原文）；平台不可达条目（如 Android 专有页面在鸿蒙不显示/入口不存在）不采集 trace，记 frames=0 与依据（截图/layout/源码原文），不得只写「未测」；已排除的第三方插件条目不采集、不建 checklist 行、不计入统计。**
- 控件定位：优先文本/语义（设备 layout 实测）+ 归一化坐标（0~1000，左上 (0,0)，仅当前滚动位置有效，滚动后会变）。「☰」= 聊天页顶栏左上菜单键（实测中心约 (72,92)）。
- 耗 token：是 = 会向模型发送消息/触发模型调用或产生模型费用；否 = 本地/只读/纯导航；条件 = 特定按钮或后续动作才耗。
- 分组说明：shell=抽屉/主壳/快捷入口/主机/模式/宠物/启动引导；session=会话与聊天页（SSH 活动会话）全部视图；settings=设置 41 个 SettingsPageId 页面及设置搜索；features=feature_catalog.dart 29 个 id 及其子页；other=工坊/酒馆/伙伴小屋/分享/更新/回放等。

## 1. shell 分组（主壳 / 抽屉 / 会话列表 / 搜索 / 归档 / 工作区 / 新建会话 / 分组 / 置顶菜单 / 来访日历 / 热力图 / 账户入口 / 通知卡片 / 模式切换 / 宠物 / 启动引导）

### 1.1 抽屉与主壳（shell/drawer）

| 编号 | 名称 | 入口路径（从当前聊天页起） | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/drawer/01 | 抽屉（对话列表侧栏） | 聊天页顶栏 ☰ | 按钮「对话列表」/ ☰ (72,92) | 否 | 顶部：来过 N 天、切换模式、新对话；搜索对话；鲸鱼娘；工作区切换；筛选条；会话列表；底部身份栏。实测截图 raw/shell/screenshots/07-drawer-open.jpg |
| shell/drawer/02 | 来过 N 天（来访日历入口） | ☰ → 左上「来过 10 天」 | 按钮 (198,97) | 否 | 打开「来过的日子」sheet（见 shell/calendar/01） |
| shell/drawer/03 | 切换模式 | ☰ → 顶部「切换模式」 | 按钮 (489,97) | 否 | 打开模式 sheet（见 shell/mode/01） |
| shell/drawer/04 | 新对话 | ☰ → 顶部「新对话」 | 按钮 (689,97) | 否 | 新建空会话；发送消息才耗 token |
| shell/drawer/05 | 搜索对话 | ☰ → 「搜索对话」 | 按钮 (422,159) | 否 | 打开 SessionSearchPage（见 features/catalog/22） |
| shell/drawer/06 | 鲸鱼娘（伙伴小屋入口） | ☰ → 「鲸鱼娘」 | 按钮 (422,217) | 否 | 打开伙伴小屋 CompanionPage（other/companion） |
| shell/drawer/07 | 工作区切换器 | ☰ → 「工作区：全部对话。切换工作区」 | 按钮 (195,271) | 否 | 选项：全部对话 / 各工作区 / 添加工作区 / 管理工作区（→ WorkspacesPage） |
| shell/drawer/08 | 对话列表选项（…） | ☰ → 筛选行右侧「…」 | 按钮「对话列表」(768,271) | 否 | 排序（最近活动/创建时间）、新建文件夹、管理文件夹、已归档、多选 |
| shell/drawer/09 | 筛选条 | ☰ → 筛选按钮 | 全部 (101,313)、运行中 (290,313)、待确认 (497,313)、未读 N (713,313) | 否 | 空态：没有运行中的对话 / 没有待确认的对话 / 没有未读对话 / 还没有对话 |
| shell/drawer/10 | 会话条目 | ☰ → 点任一会话行 | 按钮如「排查 Magpie 缓存命中率与会话路由 (1)」(422,783)、置顶行 (422,467) | 条件 | 打开会话；行内显示置顶/未读/正在运行标记与时间 |
| shell/drawer/11 | 会话长按菜单 | ☰ → 长按会话条目 | 菜单项 | 否 | 取消置顶/置顶、重命名、移到其他文件夹、移到文件夹、分享、多选、归档 |
| shell/drawer/12 | 重命名对话 | 长按会话 → 重命名（或对话概览） | 输入框「对话标题」+ 保存 | 否 | 失败提示：没能重命名，稍后再试 |
| shell/drawer/13 | 多选模式 | 长按菜单 → 多选 | 头部「选择对话」「已选 N 个」「取消全选/全选」「完成」 | 否 | 只读会话（readOnly）不进入多选 |
| shell/drawer/14 | 多选操作栏 | 多选后底部操作栏 | 移到文件夹、置顶、归档、删除 | 否 | 删除提示「无法撤销，与归档不同」；删除中「正在删除对话…」 |
| shell/drawer/15 | 文件夹分组 | ☰ → 列表「文件夹」分组 | 文件夹头、文件夹行 | 否 | 新建文件夹、管理文件夹、编辑文件夹（名称/标记/颜色）、删除文件夹、拖动排序、文件夹内新对话、移出文件夹 |
| shell/drawer/16 | 归档 | 长按会话 → 归档；或多选 → 归档 | 菜单项/操作栏 | 否 | 进行中会提示「进行中的一轮会停止」；归档提示条含「撤销」；已归档在搜索页与列表选项可查 |
| shell/drawer/17 | 身份栏 | ☰ 底部 | 主机名按钮 (348,922)、全部功能 (614,922)、设置 (757,922) | 否 | 主机名→HostSheet（shell/host/01）；全部功能→AllFeaturesPage；设置→SettingsScreen；长按设置→设置搜索 |
| shell/drawer/18 | 账户入口/通知卡片 | ☰ → 顶部 AccountNoticeCard / UsageUpgradeNotice | 卡片按钮：了解、关闭 | 否 | 有新账号提示或匿名统计升级提示时出现；「了解」打开用量说明 |
| shell/drawer/19 | 重启后恢复条 | ☰ → 顶部 AutoResumeBanner | 全部接着做、知道了、看看 | 条件 | 点「全部接着做/接着做 N 个」会续跑会话（耗 token）；详情 sheet：等你选/这次/之前/都不用了 |
| shell/drawer/20 | 安全模式条 / 根目录维护条 | ☰ → 顶部横幅 | 去引擎页；关闭并恢复启动 | 否 | SafeModeBanner（帮我修复/正常启动）；RootMaintenanceBanner（Ubuntu 根目录维护模式已开启） |
| shell/drawer/21 | Agent 引擎栏 | ☰ → 引擎栏（外部 Agent 时） | 引擎条目/切换/历史会话 | 否 | 外部 Agent 的历史会话列表：{name} 的历史会话、重试、新对话 |
| shell/drawer/22 | 列表加载/错误/引擎未运行空态 | ☰ | 重试、启动引擎 | 否 | 引擎正在启动/引擎未运行/连不上「{name}」/正在重新连接/立即重试/连接后显示这台主机上的对话 |
| shell/drawer/23 | 新建/编辑文件夹 sheet | ☰ → 对话列表「…」→ 新建文件夹/编辑文件夹 | FolderEditorSheet：名称、标记、颜色、保存、删除文件夹、取消 | 否 | 组件 FolderEditorSheet；删除前有确认 |
| shell/drawer/24 | 管理文件夹 sheet | ☰ → 对话列表「…」→ 管理文件夹 | ManageFoldersSheet：文件夹列表、拖动排序、重命名、删除、完成 | 否 | 组件 ManageFoldersSheet |
| shell/drawer/25 | 抽屉视图设置 sheet | ☰ → 对话列表「…」→ 视图/显示设置 | DrawerViewSheet：视图样式、显示项、完成 | 否 | 组件 DrawerViewSheet |
| shell/drawer/26 | 重启后恢复详情 sheet | ☰ → 顶部恢复条 → 详情/查看 | AutoResumeSheet：等你选/这次/之前/都不用了、全部接着做、知道了 | 条件 | 点「全部接着做/接着做 N 个」会续跑会话（耗 token） |

### 1.2 主机切换与网络详情（shell/host）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/host/01 | 切换主机 sheet | ☰ → 身份栏主机名「当前主机：CachyOS@lsl，已连接」 | 按钮 (348,922)；sheet 标题「切换主机」 | 否 | 实测：关闭 (500,346)；条目见下 |
| shell/host/02 | 本机条目 | 切换主机 sheet → 本机 | 行 (500,483)：本机 / 这台手机上的 DSH / 没有正常退出 | 否 | 切换本机引擎 |
| shell/host/03 | SSH 主机条目 | 切换主机 sheet → CachyOS@lsl | 行 (500,564)：SSH · lsl@192.168.1.2 · 已连接 | 否 | 当前连接（勾选）；SSH 隧道无 LAN/P2P 路径检测 |
| shell/host/04 | 远程主机条目 | 切换主机 sheet → cachyos-x8664 | 行 (500,645)：远程 · Linux · 在线 | 否 | 经 DSH Remote 中继 |
| shell/host/05 | 蜂巢入口 | 切换主机 sheet → 蜂巢 | 行 (500,751) | 否 | → HivePage（features/hive） |
| shell/host/06 | 伙伴小屋入口 | 切换主机 sheet → 伙伴小屋 | 行 (500,836) | 否 | → CompanionPage（other/companion） |
| shell/host/07 | 管理远程主机 | 切换主机 sheet → 管理远程主机 | 行 (500,909) | 否 | → RemoteScreen（features/remote） |
| shell/host/08 | 网络详情 | 切换主机/远程主机 → 网络详情 | 刷新网络信息 / 测量延迟 | 否 | 主机、连接方式、状态、当前路径、连接耗时、RTT、ICE IP 版本、ICE 协议、最近观测、回落原因；SSH 提示无 LAN/P2P 测量 |
| shell/host/09 | 添加/编辑 SSH 主机表单 | 切换主机 → 管理远程主机 → SSH 主机/添加 SSH 主机；或 远程主机→SSH 主机→编辑 | SshHostFormPage：名称、主机、端口、用户名、登录方式（密码/私钥）、粘贴私钥、导入私钥、登录令牌、重置主机指纹、保存、删除主机 | 否 | 连接失败时校验提示；保存后回到远程主机列表 |
| shell/host/10 | 主机指纹确认对话框 | 首次连接/指纹变化 → 继续连接 | HostKeyDialog：指纹、是这台电脑，开始配对/不是这台/取消 | 否 | 安全确认；测量时只读记录，不确认未知主机 |
| shell/host/11 | 中继信任确认对话框 | 自建中继/远程主机 → 信任提示 | RelayTrustDialog：中继地址、信任并继续、取消 | 否 | 安全确认；不修改中继配置 |
| shell/host/12 | 自建中继登录 sheet | 远程主机 → 自建中继地址/令牌 → 登录 | SelfHostedLoginSheet：中继地址、访问令牌、登录、取消 | 否 | 令牌输入；不发送测试内容 |

### 1.3 来访日历与热力图（shell/calendar）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/calendar/01 | 来过的日子 sheet | ☰ → 来过 N 天 | 标题「来过的日子」；上个月/下个月；本月/一共/连续来了；月历泡泡（点某天提示 {date}，来过）；里程碑文案；Star 人数 | 否 | 组件 VisitCalendar；打开即点亮当天泡泡（会改 visits.lit，测量后注意记录） |
| shell/calendar/02 | 过去一年的对话（热力图） | 来过的日子 sheet 下半部 | 标题「过去一年的对话」；少/多图例；最多的一天聊了 N 轮；空态「聊一轮，今天这格就会亮起来」 | 否 | 组件 TalkHeatmap；格点按天，单位轮 |

### 1.4 快捷入口与设置搜索（shell/quickpanel）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/quickpanel/01 | 快捷入口面板 | 聊天页从右向左滑（设置→界面→左滑快捷入口可开关/配条目） | 面板标题「快捷入口」；条目：网页版、远程主机、插件、本机引擎、设置、搜索设置、全部功能、界面 + 插件入口（来自「{plugin}」） | 否 | 面板底部提示「在『{path}』里调整」；无条目时左滑不打开 |
| shell/quickpanel/02 | 设置搜索页 | 快捷入口→搜索设置；或 ☰ 长按设置键；或 设置→搜索设置 | 输入框「搜索设置」；常用；最近；问 AI：「{query}」 | 条件 | 「问 AI」会发消息给模型（耗 token）；搜到条目直接跳设置页 |
| shell/quickpanel/03 | 快捷入口条目配置 sheet | 设置→界面→显示的入口 | 勾选条目；无选择提示 | 否 | 组件 QuickPanelItemsSheet |

### 1.5 模式切换（shell/mode）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/mode/01 | 模式 sheet | ☰ → 切换模式 | 标题「模式」；工作（和 DSH 一起干活）、伙伴小屋（和她待一会儿）、酒馆（导入角色卡，开始一段故事）；「启动时进入」 | 否 | 组件 ModeSheet；可设启动默认模式 |
| shell/mode/02 | 切换到网页界面 | 模式 sheet → 切换到网页界面 | 条目 | 否 | DSH 官方网页版（内嵌 DshWebTarget / LocalWebScreen / WebViewPage）；**内嵌 WebView（非原生内容）**：只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染 |

### 1.6 宠物（shell/pet）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/pet/01 | 宠物浮层 | 聊天页（悬浮精灵） | 点击气泡 / 连点三下 / 长按 | 否 | 气泡点击→跳到等你的会话；连点三下挠痒；长按→宠物菜单；行为提示见空态小技巧 |
| shell/pet/02 | 宠物菜单 | 长按宠物 | 换宠物、藏起来 1 小时、宠物设置 | 否 | 组件 pet_menu |
| shell/pet/03 | 宠物选择器 | 宠物菜单→换宠物；设置→宠物 | 网格、导入宠物（zip：pack.json + 序列帧 PNG）、长按删除 | 否 | 导入错误提示：不是 zip / 缺 pack.json / 格式不对 / 过大等 |

### 1.7 启动引导（shell/onboarding）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/onboarding/01 | 欢迎页 | 首次启动；或 设置→关于→重新打开安装向导 | 「开始」 | 否 | WelcomePage；安装向导入口 |
| shell/onboarding/02 | 运行位置选择 | 欢迎→开始 | 本机、远程主机、和角色聊天（接回 DeepSeek 对话） | 否 | RuntimeChoice；标注存储/内存/推荐 |
| shell/onboarding/03 | 连接 DeepSeek | 运行位置→继续 | 用 DeepSeek 账号登录、使用 API Key、其他模型渠道、稍后设置 | 条件 | 登录会在浏览器完成（不耗 token，但会登录账号） |
| shell/onboarding/04 | API Key 页 | 连接页→使用 API Key | 输入框、粘贴、清空、显示/隐藏、保存、保存并继续、稍后设置、获取 API Key | 否 | ApiKeyPage；校验提示（sk- 开头/不完整） |
| shell/onboarding/05 | 本机运行环境安装页 | 运行位置→本机 | 安装、改用远程主机、返回 | 否 | LocalInstallPage；空间不足提示 |
| shell/onboarding/06 | 运行环境准备页 | 安装后 | 进度、安装日志、查看日志、重试、导出诊断包、改用远程主机 | 否 | RuntimeSetupPage/SetupProgress |
| shell/onboarding/07 | 外观步骤 | 准备就绪→继续 | 选择外观、轻量模式、继续 | 否 | AppearanceStepPage |
| shell/onboarding/08 | 精简步骤 | 外观→继续 | 完整 / 精简模式；勾选要收起的模块；收起所选；返回 | 否 | SlimStepPage |
| shell/onboarding/09 | 访问权限引导 | 精简→继续 | 逐项去设置（文件/悬浮窗/无障碍/通知/麦克风/后台/手机操控）、跳过、设好了、去应用信息 | 否 | AccessPickPage/AccessWalk；按机型给出设置路径 |
| shell/onboarding/10 | 权限汇总页 | 访问引导后 | 都开好了 / 还有 N 项没开；继续 | 否 | AccessSummaryPage |
| shell/onboarding/11 | 官方渠道页 | 引导流程 | GitHub 仓库、官方网站、作者主页、B站主页、X 主页、GitHub 主页、我已了解，继续 | 否 | OfficialChannelsPage |
| shell/onboarding/12 | 手机操控确认方式 sheet | 引导流程 | 关键步骤先问我 / 全程自动 / 开启全程自动 / 继续 | 否 | PhoneModeSheet |
| shell/onboarding/13 | 安全模式修复卡 | 启动失败 / 安全模式条→帮我修复 | 恢复配置、停用第三方插件、进入安全模式、正常启动、查看日志、导出诊断包 | 否 | SafeModeCard / recovery_actions / safe_mode_actions |
| shell/onboarding/14 | 引擎失败卡 | 启动失败 | 重试、用 tawcroot 启动、正常启动、后台运行、远程主机、查看日志 | 否 | EngineFailureCard |
| shell/onboarding/15 | 准备就绪状态 sheet | 运行环境准备/安装完成 | _SetupStatusSheet：进度、安装日志、查看日志、重试、导出诊断包、继续 | 否 | 组件 _SetupStatusSheet；仅在准备流程中出现 |

### 1.8 工作区（shell/workspace）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| shell/workspace/01 | 工作区页 | ☰ → 工作区切换器→管理工作区；或 全部功能→工作区 | 标题「工作区」；添加工作区；{count} 个工作区；重试；空态「还没有工作区」 | 否 | WorkspacesPage（features/catalog/23） |
| shell/workspace/02 | 工作区切换下拉 | ☰ → 工作区切换器 | 全部对话 / 各工作区 / 添加工作区 / 管理工作区 | 否 | WorkspaceSwitcher；无工作区时选项在搜索框右侧 |
| shell/workspace/03 | 选择文件夹位置 sheet | 工作区→添加工作区→选择文件夹；或 输入路径 | DirectoryLocationsSheet：默认工作目录、主目录、手机存储、下载、文档、位置、最近、输入路径、前往、新建文件夹、选择、根目录、用系统窗口选择 | 否 | 组件 DirectoryLocationsSheet；写完整路径输入 |
| shell/workspace/04 | 目录浏览页 | 选择文件夹→进入目录/输入路径 | DirectoryBrowserPage：文件夹列表、文件列表、回到上一级、新建文件夹、选择、重试、空文件夹 | 否 | 组件 DirectoryBrowserPage；路径只读浏览 |
| shell/workspace/05 | 工作区分组选择 sheet | 工作区页→分组/文件夹选择 | _GroupPicker：分组选项、取消 | 否 | 组件 _GroupPicker |

## 2. session 分组（会话/聊天页：SSH 连接状态的活动会话及全部视图）

测量对象：当前聊天页「排查 Magpie 缓存命中率与会话路由 (1) · SSH · 默认工作区」，主机 CachyOS@lsl（SSH · lsl@192.168.1.2 · 已连接）。

### 2.1 聊天页顶栏与消息（session/chat）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| session/chat/01 | 聊天页顶栏 | 当前聊天页 | ☰ (72,92)；标题胶囊「排查 Magpie 缓存命中率与会话路由 (1) · SSH · 默认工作区」(428,93)；语音通话；新对话 | 否 | 实测截图 raw/shell/screenshots/01-chat-initial.jpg |
| session/chat/02 | 标题胶囊→对话详情 | 点标题胶囊 | 按钮 (428,93) | 否 | SessionDetailPage.open(toggle)；语义含「查看对话详情」 |
| session/chat/03 | 语音通话 | 顶栏电话按钮 | 按钮 | 是 | VoiceCallPage：正在接通/在听/你在说/想一想/静音/挂断/免提/听筒/跳过这段回答/通话设置；通话会向模型发消息 |
| session/chat/04 | 新对话 | 顶栏新对话按钮 | 按钮 | 否 | 新建空会话 |
| session/chat/05 | 消息列表/滚动 | 聊天页 | 上下滑 | 否 | 向上滑加载更早；长回复可折叠；回到底部/待确认提示 |
| session/chat/06 | 用户消息长按菜单 | 长按自己的消息 | 复制、选择文字、引用、分享、朗读、编辑后重发 | 条件 | 编辑后重发会再发模型（耗 token）；附件需重新添加 |
| session/chat/07 | AI 回复长按菜单 | 长按 AI 回复 | 复制、选择文字、引用、分享、朗读、叫别的 Agent 看看、重新回答、从这里分叉、编辑后重发 | 条件 | 重新回答/分叉/编辑后重发会再调模型；叫别的 Agent 看看→Hive；朗读可能计费 |
| session/chat/08 | 代码块操作 | 聊天页代码块 | 自动换行、复制 | 否 | 实测聊天页含 bash 代码块（node magpie-deveco-compare/…） |
| session/chat/09 | 文件链接/产物卡 | 点击回复中的文件链接/产物卡 | ArtifactPreviewPage：看效果/看源码/更多操作/分享/用其他应用打开/工作区/下载/重试 | 否 | 实测「patch-fast-pool-auto.cjs」链接 |
| session/chat/10 | 图片查看 | 点击图片 | 双击放大、双指缩放、长按保存、分享 | 否 | 组件 ImageViewerPage |
| session/chat/11 | 工具调用步骤行 | 聊天页工具/步骤行 | 点行→StepDetailPage | 否 | 步骤详情：提问、状态（成功/失败/需要授权/已拒绝/已取消/进行中）、工具、参数、改动、全屏查看、读到的内容、写入的内容、错误、输出、结果、重试、用时、首字、速度、用量、模型、计时、复制 |
| session/chat/12 | 本轮脚注 | 聊天页每轮末尾「本轮 4 分 02 秒 · 12 步 · 3.18M tokens · 162 tokens/秒」 | 按钮 (851,711) | 否 | → TrajectorySheet（本轮轨迹）：模型、工具、输入、缓存命中、输出、首字、估算、步骤时间线 |
| session/chat/13 | 改动卡 | 聊天页改动文件卡 | 点卡→ChangeDiffPage（ui/chat/diff_page.dart） | 否 | 本轮改动：N 个文件、复制补丁、不换行/自动换行、复制路径、第 N 次修改、新建文件、空文件提示 |
| session/chat/14 | 输出全文页 | 工具输出「查看全部」 | OutputPage | 否 | 复制全文、回到开头、跳到末尾、行数/字数 |
| session/chat/15 | 产出的文件条/卡 | 聊天页产出文件卡 | 点卡→SessionArtifactsPage / ArtifactPreviewPage | 否 | 交付/生成分组、共 N 个文件 |
| session/chat/16 | 时间线条 | 聊天页「时间线：定位 magpie deveco 变慢原因，完成 87%」 | 按钮 (500,816) | 否 | → TimelineSheet（时间线）：任务/时间脉络、详情、继续、暂停、留言、优先级、收起、全部讨论 |
| session/chat/17 | 目标条 | 聊天页目标条（有目标时） | 点条→GoalSheet | 条件 | 目标/编辑目标/暂停/恢复/清除目标（继续/恢复会推进目标→耗 token） |
| session/chat/18 | 用量/上下文环 | 聊天页状态条/上下文环 | 点→UsageSheet | 否 | 用量、订阅额度（5 小时/7 天）、DeepSeek 余额、上下文、本对话、系统/工具/消息 tokens、预计下次请求、上次请求、刷新额度 |
| session/chat/19 | 权限胶囊 | 聊天页「本对话的权限：完全权限」 | 按钮 (184,866) | 否 | → 权限 sheet/PermissionPage：当前对话、新对话默认、设为新对话默认、手机文件、手机操控确认 |
| session/chat/20 | 计划模式开关 | + 面板「本对话」/对话概览 | PlanModeRow 开关 | 否 | AI 先出方案，不改文件 |
| session/chat/21 | + 面板 | 聊天页输入框左侧「+」 | 相册、拍照、文件、生成、语音通话、本对话（权限、计划模式、手机操控/系统操作、确认方式） | 条件 | 「生成」进入图像/视频生成（耗 token/额度）；「语音通话」耗 token |
| session/chat/22 | 输入框 | 聊天页底部「给 DSH 发消息…」 | 输入框 (500,926) | 否 | 点击聚焦（不发送）；聚焦后输入行出现模型胶囊 |
| session/chat/23 | 发送/停止/发送方式 | 输入框右侧 | 发送、停止生成、长按发送键 | 是 | 发送方式 sheet：插话（不打断，AI 下一步看到）、中断并发送、排队（本轮结束后发送）、接着说；生成中显示「停止生成/正在停止」 |
| session/chat/24 | 模型胶囊 | 聚焦输入框后出现 | 语义「模型：V4.1 Flash 1017 · 商汤小浣熊，思考深度极少」；按钮 (472,566) | 否 | → ModelSheet（选择模型）：渠道条、模型卡、思考深度、管理模型、管理渠道、添加其他渠道、填写 API Key；实测见 protocol §5 |
| session/chat/25 | 语音输入 | 输入框右侧麦克风 | 语音输入 / 停止语音输入 | 条件 | 正在聆听…/正在转写…；转写文字进输入框，发送才耗 token |
| session/chat/26 | @ 提及 | 输入框输入 @ | 提及面板 | 否 | 引用工作区文件或别的对话（reference 功能回到聊天） |
| session/chat/27 | / 指令面板 | 输入框输入 / | 指令/技能列表 | 条件 | 指令如 /compact（压缩上下文）、/model（切换模型）；执行指令按语义可能耗 token |
| session/chat/28 | 发送失败/重试/继续 | 消息状态条 | 未送达·已保留、立即发送、编辑后重发、撤回、取消、重试、继续 | 是 | 重试/继续/立即发送会再发模型 |
| session/chat/29 | 插话/排队状态条 | 聊天页 | 插话·下一步生效、排队中·本轮结束后发送、改为插话、立即发送、撤回 | 否 | 撤回/改为插话不耗；立即发送耗 |
| session/chat/30 | 待确认条 | 聊天页 | N 项待确认、回到底部、等待确认卡片 | 否 | 批准/拒绝会继续执行（可能耗 token） |
| session/chat/31 | 只读子代理条 | 聊天页（子代理会话） | 提示条 | 否 | 一次性子代理，只能查看 |
| session/chat/32 | 重新回答/分叉提示条 | 聊天页 | 返回原对话、换模型、检查更新、保留为新版本 | 条件 | 换模型→ModelSheet；检查更新→UpdateSheet |
| session/chat/33 | 多版本切换 | 消息底部 | 上一版回答、下一版回答 | 否 | 切换已生成版本 |
| session/chat/34 | 引用（quote） | 选中回复文字→引用 | 引用按钮 | 否 | 只追问选中片段 |
| session/chat/35 | 朗读/停止朗读 | 消息操作 | 朗读、停止朗读 | 条件 | 走语音服务（DeepSeek/云端可能计费） |
| session/chat/36 | 媒体生成 sheet | + → 生成 | 图像/视频、模型、比例、数量、清晰度、时长、管理 | 是 | 生成会消耗额度/触发模型服务 |
| session/chat/37 | 附件选择器 | + → 相册/拍照/文件 | 选图/拍照/选文件 | 否 | 附件随消息发送才耗 |
| session/chat/38 | 空态与建议词 | 新建空会话 | 看看工作区、写个小脚本、新建项目、讲讲 Git；小技巧/下一条 | 是 | 点建议词会发送消息（耗 token） |
| session/chat/39 | 新对话选项 | 新对话页 | 更改、Agent 引擎、预设、权限、文件夹 | 否 | 新对话的权限/预设/文件夹 |
| session/chat/40 | 引擎未连接/切换工作区 | 聊天页空态 | 重新连接、切换工作区 | 否 | 引擎未连接提示；在「{value}」中 |
| session/chat/41 | 发送失败/重连提示条 | 聊天页 | 重试/继续/检查更新 | 条件 | 主机重启后恢复等 |
| session/chat/42 | 本对话面板（+ → 本对话） | 聊天页输入框左侧「+」→ 本对话 | 权限、计划模式、手机操控/系统操作、确认方式 | 否 | 组件 PlanModeRow/SessionPermissionPage 入口；纯本地开关 |
| session/chat/43 | 本对话权限页 | + → 本对话 → 权限；或权限胶囊→本对话 | SessionPermissionPage：当前对话、新对话默认、设为新对话默认、恢复默认、手机文件、手机操控确认 | 否 | 与 settings/page/04 同组件；切换后记录并恢复 |
| session/chat/44 | 确认方式页 | + → 本对话 → 确认方式；或权限胶囊→手机操控确认 | _ConfirmModePage：每次都询问、本任务免确认、始终免确认 | 否 | 组件 _ConfirmModePage；高风险项只记录不切「始终免确认」 |
| session/chat/45 | 顶栏定时钟（自动化任务 sheet） | 当前聊天页顶栏（有进行中的自动化任务时显示时钟胶囊） | HeaderScheduleSheet：自动化任务、没有进行中的任务、下次 {value}、未命名任务、已结束、接下来、立即运行、管理 | 条件 | 「立即运行」会向关联对话发送指令（耗 token）；管理→features/catalog/11 |
| session/chat/46 | 自动化任务详情 sheet | 顶栏定时钟 → 点某个任务 | ScheduleTaskSheetPage：任务标题、立即运行、管理、已结束、接下来、发送中… | 条件 | 组件 ScheduleTaskSheetPage；立即运行耗 token |
| session/chat/47 | 顶栏子代理谱系 sheet | 当前聊天页顶栏「N 个子代理，M 个运行中」 | LineageSheet：子代理、没有派出子代理、子代理列表 | 否 | 组件 LineageSheet；点条目查看子代理会话 |
| session/chat/48 | 子 Agent 泳道页 | 子代理会话/子代理详情 → 泳道/步骤 | AgentLanePage：子 Agent、进行中、已完成、失败、已停止、等待开始、{count} 次工具、{count} tokens、停止、更早的内容 | 否 | 组件 AgentLanePage；「停止」会终止子代理（耗 token 任务） |
| session/chat/49 | 子代理会话详情页 | 子代理条目/对话详情子代理 tab → 点条目 | AgentDetailPage：信息、进度、子代理、改动、用量、插件、历史会话、新对话、返回、对话详情、快捷入口、重命名、终端、Agent 设置、换个 Agent 接着做、结束会话 | 条件 | 「新对话/换个 Agent 接着做/结束会话」可能触发模型调用；插件 tab 第三方内容排除 |
| session/chat/50 | 媒体查看器 | 点击 AI 生成图片/图片附件；消息图片 | MediaViewerPage：{index} / {count}、编辑、复制提示词、详情、返回、分享、在其他应用中打开、AI 生成、无法读取文件、C2PA、隐式、可见水印、原文、模型、尺寸、时长、费用、来源标识、文件 | 否 | 组件 MediaViewerPage；只读查看 |
| session/chat/51 | 视频查看器 | 点击视频附件/生成视频 | MediaVideoViewerPage：播放、暂停、保存到相册、正在加载视频…、此版本暂不支持在 App 内播放视频、在其他应用中打开、重试 | 否 | 组件 MediaVideoViewerPage；保存到相册会写本地文件 |
| session/chat/52 | Mermaid 图表预览页 | 点击消息中的 Mermaid 图表 | MermaidPreviewPage：图表预览、复制代码、返回、需要联网、图表语法有误、图表已关闭 | 否 | 组件 MermaidPreviewPage |
| session/chat/53 | 消息长按菜单 sheet | 长按用户消息/AI 回复 | MenuSheet：复制、选择文字、引用、分享、朗读、编辑后重发、重新回答、从这里分叉、叫别的 Agent 看看 | 条件 | 组件 MenuSheet；重新回答/分叉/编辑后重发/叫别的 Agent 耗 token |
| session/chat/54 | 选择文字 sheet | 消息长按菜单 → 选择文字 | _SelectTextSheet：文本选区、复制、引用、取消 | 否 | 组件 _SelectTextSheet |
| session/chat/55 | 外部 Agent 引擎聊天主屏 AgentChatScreen | 新对话/切换主机选外部 Agent 引擎（Claude Code/Codex/ACP 等）后的聊天页；或 Agent 对话面板 | 输入框「给 {name} 发消息…」、发送、停止、插话/排队、切换渠道、历史会话、新对话、审批卡、计划卡、工具调用、运行状态、重新连接 | 条件 | 外部 Agent 引擎激活时替代原生聊天页（home_shell.dart）；发送消息会调用外部 Agent（耗 token）；本方案不发送 |
| session/chat/56 | 历史会话 sheet AgentHistorySheet | 外部 Agent 聊天页顶栏/Agent 对话面板→历史会话 | 标题「{name} 的历史会话」、会话列表（标题、路径/时间、运行中圆点）、加载骨架、空态「还没有能继续的会话」、读不到历史会话/重试 | 否 | 选中会话会恢复/继续该 Agent 会话（只记录不点） |
| session/chat/57 | 小应用全屏页 DshAppPage | 聊天消息中的小应用卡片→右上「全屏」；或小应用「正在全屏运行」 | 小应用全屏 WebView、正在全屏运行、重新运行、源码、N 个错误、让 AI 修复、在浏览器打开 {host}？、好、小应用已停止、小应用试图离开自己的页面已重新载入、关闭/返回 | 条件 | **内嵌 WebView（非原生内容）**：只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染；「让 AI 修复」会发消息（耗 token），不点 |

### 2.2 对话详情与面板（session/detail）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| session/detail/01 | 对话详情页 | 点顶栏标题胶囊；或 全部功能→对话详情 | 标题「对话详情」；标签条 | 否 | 标签：轨迹、改动、文件、进度、上下文、子代理、后台（有后台任务时）、插件（有插件 tab 时） |
| session/detail/02 | 轨迹 tab | 对话详情→轨迹 | 轮次列表：共 N 轮、进行中、用时、步骤、加载更早的轮次、在对话中查看、查看步骤、出错/被中断/达到输出上限 | 否 | 每轮步骤与耗时 |
| session/detail/03 | 改动 tab | 对话详情→改动 | 改动了 N 个文件、改了 N 次、对话改动、空态「还没有改过文件」 | 否 | 只统计写入/编辑工具改动，shell 改动不在内 |
| session/detail/04 | 文件 tab | 对话详情→文件 | WorkspaceFilesPage：文件树、文件预览、返回 | 否 | 工作区文件 |
| session/detail/05 | 进度 tab | 对话详情→进度；或 全部功能→目标与待办 | 目标、待办（未开始/进行中/已完成/受阻）、计划模式、每轮用量、命中 {percent}、第 N/M 轮 | 否 | 没有目标时提示「还没有目标或待办」 |
| session/detail/06 | 上下文 tab | 对话详情→上下文 | 上下文用量、模型、思考深度、权限、Agent 预设、主机、版本、工作区、自动化任务、后台任务、子代理 | 否 | 用量数据来自引擎 |
| session/detail/07 | 子代理 tab | 对话详情→子代理；或 全部功能→子代理 | 派活记录、没有派出子代理、失败/取消/拒绝状态 | 否 | 子代理列表 |
| session/detail/08 | 后台 tab | 对话详情→后台 | 后台任务列表（JobsPage 复用） | 否 | 仅当会话有后台任务 |
| session/detail/09 | 插件 tab | 对话详情→插件 | 主机插件 tab 面板 | 否 | 仅当主机有插件 tab；**第三方插件提供的 tab 内容排除（非原生，不测），仅测内置/官方插件 tab** |
| session/detail/10 | 对话概览/信息面板 | 对话详情/宽屏侧栏「信息」 | 重命名、轮数、用时、步骤、改动文件、上下文、工作区、模型、思考深度、权限、Agent 预设、主机、版本、自动化任务、后台任务、子代理、还有 N 项 | 否 | ConversationOverview；点标题可重命名 |
| session/detail/11 | 对话面板标签 | 对话侧栏/面板 | 信息、进度、子代理、改动、用量、插件、历史会话、快捷入口、重命名 | 否 | AgentConversationPanel |
| session/detail/12 | PR 面板 | 对话详情/工作区 PR 卡 | PR、检查（CI passed/total）、评审、能否合并、登录 GitHub、换账号、退出、刷新、在 GitHub 打开 | 否 | 未登录时 GitHub 每小时 60 次限流；登录后 5000 次 |
| session/detail/13 | 执行主机 sheet | 对话详情→执行在 | 这台手机、这台主机、选一个目录、添加电脑、输入路径、主目录、显示隐藏、在「{folder}」执行 | 否 | ExecHostSheet；可切换命令与文件读写所在主机 |
| session/detail/14 | 重命名对话 | 长按会话→重命名；或概览 | 输入框「对话标题」、保存 | 否 | 失败提示 |
| session/detail/15 | 后台任务页/输出 | 对话详情→后台；或 全部功能→后台任务 | 见 features/catalog/06、features/catalog/06/01 | 否 | JobsPage/JobOutputPage |
| session/detail/16 | 工作区文件页 | 对话详情→文件；或 全部功能→文件 | 见 features/catalog/03 | 否 | WorkspaceFilesPage |
| session/detail/17 | 产出的文件页 | 对话详情/全部功能→产出的文件 | 见 features/catalog/02、features/catalog/02/01 | 否 | SessionArtifactsPage/ArtifactPreviewPage |
| session/detail/18 | 文件预览页 | 工作区文件页/对话文件 tab → 点文件 | FilePreviewPage：文件内容、返回、更多操作、复制路径、打不开/空文件提示 | 否 | 组件 FilePreviewPage（ui/session/workspace_files.dart）；只读预览 |
| session/detail/19 | PR 面板 sheet | 对话详情/工作区 PR 卡 → 展开 | PullRequestSheet：PR、检查、评审、能否合并、登录 GitHub、换账号、退出、刷新、在 GitHub 打开 | 否 | 组件 PullRequestSheet；未登录限流 |

### 2.3 SSH 连接状态与限制（session/ssh）

| 编号 | 名称 | 入口路径 | 控件定位 | 耗token | 备注 |
|---|---|---|---|---|---|
| session/ssh/01 | SSH 连接标识 | 当前聊天页标题胶囊；切换主机 sheet | 标题「… · SSH · 默认工作区」；行「CachyOS@lsl · SSH · lsl@192.168.1.2 · 已连接」 | 否 | 当前会话即 SSH 活动会话；drawer 底部身份栏显示 CachyOS@lsl 已连接 |
| session/ssh/02 | SSH 下不可用/受限功能提示 | 各功能页内 | 文案提示 | 否 | 终端「这个连接用不了终端」（Remote 中转时）；导出「这个连接导不了」；Cordis「这个连接看不到 Cordis」；Bots「经中转连接时用不了 Bot」；Team「这条连接还切换不了团队模式」；网络详情提示 SSH 不提供 LAN/P2P 检测 |

## 3. settings 分组（设置页全部 41 个 SettingsPageId 条目及按钮/开关/行/搜索框）

入口总则：☰ → 身份栏「设置」→ SettingsScreen（hub）；或在抽屉长按「设置」→ 设置搜索页；或快捷入口→设置/搜索设置。41 个 SettingsPageId 与 spots.dart 完全一致（见下表编号 01~41）。

| 编号 | SettingsPageId | 页面名称 | 入口路径 | 主要行/控件 | 耗token | 备注 |
|---|---|---|---|---|---|---|
| settings/page/01 | hub | 设置 | ☰→设置；或快捷入口→设置；或搜索设置 | 搜索设置、账号概览卡（DeepSeek 账号/已登录/API Key/余额/登录 DeepSeek 账号/填写 Key 后即可对话/远程主机/本机引擎）、问 AI、开机自动启动、重新打开安装向导、新版 API；分组：AI（模型、模型渠道、权限、个性化）、能力（手机操控/系统操作、Linux 环境、联网搜索、图像与视频、插件）、外观（主题、宠物）、通用（界面、通知、语音、性能、后台运行、系统权限、隐私与分享）、主机（本机引擎、远程主机、引擎参数）、帮助与关于（诊断、关于）；行：对话字号、完成后收起过程、语言、使用帮助、社区、Agent | 条件 | 「问 AI」会调用模型；其余纯本地导航 |
| settings/page/02 | models | 模型 | 设置→AI→模型；或 全部功能→模型 | ProvidersPage：渠道列表、账号·登录、登录 {provider}、使用其他账号、登录原账号、取消、自定义（OpenAI、Anthropic 兼容）、网页版配置、{count} 个模型、添加渠道；子页见 settings/models/01~08 | 否 | 子页已拆为 settings/models/01~08（ProviderDetailPage、ProviderFormPage、ModelPickerSheet、ProviderModelPage、ModelContextPage、SubscriptionPage、SubscriptionLoginSheet、ModelChannelPage） |
| settings/page/03 | agentChannels | 模型渠道 | 设置→AI→模型→Agent 行；或 搜索「模型渠道」 | ModelChannelsPage：模型渠道、Key 只填一次，能用它的 Agent 共用、DSH、更多 Agent、更新、安装、用它聊天 | 否 | 无独立设置行（row:false），从 Agents 行与搜索进入 |
| settings/page/04 | permission | 权限 | 设置→AI→权限；或 聊天页权限胶囊 | PermissionPage：当前对话、新对话默认、设为新对话默认、恢复默认、手机（AI 可读写手机存储）、手机操控确认；行 permission-current / permission-default / phone-files / permission-phone-confirm | 否 | 切换「手机文件」可能需要系统存储权限 |
| settings/page/05 | personalization | 个性化 | 设置→AI→个性化 | 关于你（未设置/回答/工作方式）、可视化回复、个人偏好（→replyPrefs）、Agent 预设（→agentPresets）、重启引擎后生效/立即重启 | 否 | 含子页 replyPrefs、agentPresets |
| settings/page/06 | replyPrefs | 个人偏好 | 设置→AI→个性化→个人偏好 | 多行输入框（比如：用中文回答…）、保存、正在保存、已保存、没能保存 | 否 | 写入引擎配置，重启后生效 |
| settings/page/07 | agentPresets | Agent 预设 | 设置→AI→个性化→Agent 预设 | 新建、查看配置、复制为新预设、编辑（PresetEditorPage：名称/标识/说明/系统提示/工具/技能/上下文与模式/开始创建/开始更新）、设为新对话默认、删除、加载失败重试 | 否 | PresetEditorPage 子页 |
| settings/page/08 | phone | 手机操控 | 设置→能力→手机操控（Android；鸿蒙不显示此行） | PhoneControlScreen：开关、确认方式（每次都询问/本任务免确认/始终免确认）、停止、重试清理、重新允许手机操控、更多设置；行 phone-a11y-restore 自动恢复无障碍、phone-confirm 确认方式、phone-auto-collapse 闲置时自动收起、phone-edge-glow 屏幕边缘光效、phone-system-island 用系统灵动岛显示、phone-return 完成后返回 DSH Go、phone-background-guide 后台确认与返回；子页见 settings/phone/01~14 | 否 | Android 专有；子页 phoneAppRules/phoneAlwaysAllow/phoneAndroidShell/phoneDnd/phoneSkills/phoneUnlocks 及自检/轨迹/操作记录/技能详情/回放/受限设置引导/SkydiveLab/实时查看后台屏对话框等 |
| settings/page/09 | systemActions | 系统操作 | 设置→能力→系统操作（鸿蒙；Android 为手机操控） | SystemActionsPage：开关、确认方式（跟随权限）、最近操作/操作记录（SystemActionsLogPage，见 settings/systemactions/01）、能做的（打开应用或链接/打开系统界面/部分系统设置页/发通知/写剪贴板/闹钟和计时器/交还给你）、做不到的 | 否 | 鸿蒙专有（ohosOnly） |
| settings/page/10 | linuxEnvironment | Linux 环境 | 设置→能力→Linux 环境（鸿蒙） | 状态、开启 Linux、重新打开 App、重新安装 Linux、网络代理（跟随 App/不用代理/手动/HTTP 代理/HTTPS 代理/不走代理的地址） | 否 | 鸿蒙专有；首次开启需下载基础系统 |
| settings/page/11 | phoneAppRules | 应用名单 | 设置→能力→手机操控→应用名单 | 规则：不碰/每一步都确认/照常、添加 App、按包名添加、包名输入、取消、添加、默认规则提示 | 否 | Android |
| settings/page/12 | phoneAlwaysAllow | 始终允许 | 设置→能力→手机操控→始终允许 | 开关、确认开启、添加应用、移除、包名、已允许 N 个应用 | 否 | Android；开启后免确认发送内容 |
| settings/page/13 | phoneAndroidShell | Android Shell | 设置→能力→手机操控→Android Shell | 允许 Android Shell、申请 Shizuku 授权、打开配对引导、输入配对码、连接方式 | 否 | Android |
| settings/page/14 | phoneDnd | 不打扰模式 | 设置→能力→手机操控→不打扰模式 | 不打扰模式开关、连接方式、更多连接方式（Root/Sui）、实时查看后台屏、查看后台屏（→PhoneBackgroundPreviewDialog，见 settings/phone/14）、后台任务上限、后台视口（竖屏/横屏）、使用条件 | 否 | Android 14+ |
| settings/page/15 | phoneSkills | 手机技能 | 设置→能力→手机操控→手机技能 | 从做过的事里学、导入手机技能、我的技能、待确认、手动添加、删除技能、使用这项技能、收下/改一改/看 | 否 | Android |
| settings/page/16 | phoneUnlocks | 解除限制 | 设置→能力→手机操控→解除限制 | 系统设置、密码和验证码、DSH Go 自身（三个开关）+ 确认页「允许 AI …？」 | 否 | 高风险开关，测量时不得开启 |
| settings/page/17 | webSearch | 联网搜索 | 设置→能力→联网搜索 | 联网搜索、DeepSeek 搜索、新版搜索 API、API Key（web-search-key）、保存 | 否 | 需 API Key |
| settings/page/18 | media | 图像与视频 | 设置→能力→图像与视频 | MediaSettingsHomePage：默认模型（图像/视频）、添加服务、费用保护（每日预算/无可靠价格时每次预留）、服务列表、请求上限（单次图片张数/单张原件字节上限/服务响应字节上限/单次图片总字节上限/视频原件字节上限）；子页见 settings/media/01~02 | 否 | 子页已拆为 settings/media/01 MediaServiceDetailPage、settings/media/02 MediaUrlSheet |
| settings/page/19 | plugins | 插件 | 设置→能力→插件；或 全部功能→插件 | PluginsScreen：刷新、已安装、插件市场、安装、从本地导入（.tgz）、安装中、安全模式下不能安装或卸载、安装到本机/{host}、管理、插件详情、重试；连接器与 MCP 入口；子页见 features/plugins/01~22 | 否 | 内置插件管理照测；第三方插件面板/画布/设置内容排除（见顶部范围边界） |
| settings/page/20 | appearance | 主题 | 设置→外观→主题 | 明暗（浅色/深色/跟随系统）、配色（珊瑚/胭脂/赭石/苔绿/湖蓝/靛紫/自定义/跟随壁纸）、功能图标、桌面图标、图片快捷方式、启动画面、壁纸（提亮/压暗）、主题工坊、主题包、行 dark-mode/accent/tile-style/app-icon/icon-shortcut/launch-screen/wallpaper；子页见 settings/appearance/01~14 | 否 | 子页/弹层已拆为 settings/appearance/01~14（ThemeStudioSheet/Colors/Json、AppIconPicker、IconShortcutSheet、WallpaperPicker/Editor/Preview、LaunchScreenPicker/Preview/Editor、ThemeModePicker/PalettePicker/TileStylePicker） |
| settings/page/21 | pets | 宠物 | 设置→外观→宠物 | 行：大小、安静模式、App 外显示、显示时机、闲着时变淡、悬浮窗里显示、取景、让 AI 做一只宠物、创意工坊；按钮：立即显示、藏到 {time}、导入宠物 zip、宠物网格（长按删除）、只做动作不冒气泡；子页 settings/pets/01 PetPicker | 条件 | 「让 AI 做一只宠物」会调用模型（耗 token）；导入/换宠物不耗 |
| settings/page/22 | interface | 界面 | 设置→通用→界面 | 模式、启动时进入、首页、起始页、聊天建议；网页版：手机布局、显示代码工作视图、工作步骤收起时机、AI 工作时发送；对话：按 Enter 发送；声音：触感反馈、回复输出时轻震、界面音效、启动音；左滑快捷入口（开关/显示的入口→QuickPanelItemsSheet）；表格底色（跟随主题/淡底整表/无底色）；行 slim-mode/ui-mode/hardware-enter-sends/chat-suggestions/feel-*/quick-panel/table-tint/web-*；子页 settings/interface/01~02 | 否 | 含子页 QuickPanelItemsSheet、_ChatTextSizeSheet |
| settings/page/23 | notifications | 通知 | 设置→通用→通知 | 允许通知、一轮完成、出错或被停下、等你确认、向你提问、显示实时活动、声音/横幅与锁屏、测试通知、去开启；行 notify-enabled/notify-done/notify-failed/notify-approval/notify-question/notify-live/notify-system | 否 | 需系统通知权限 |
| settings/page/24 | voice | 语音 | 设置→通用→语音 | 语音模型（自动/DeepSeek/系统/其他云端服务）、朗读、识别方式、语音模型下载、实时字幕、语音通话（通话背景/插话打断/停顿多久算说完/口语回答/默认免提/思考提示音/后台保持通话）、朗读的声音→voiceReading | 否 | 含子页 voiceReading |
| settings/page/25 | voiceReading | 朗读声音 | 设置→通用→语音→朗读声音 | CompanionVoicePage(shared)：朗读的声音、她的声音、声音来源（跟朗读一样/DeepSeek/手机自带/常用服务/OpenAI 兼容接口/自定义 HTTP）、音色（暗潮/海星）、预置音色、克隆声音、录音、接口（地址/模型/请求/试听）、显示/隐藏 | 条件 | 试听/朗读会调用 TTS 服务（可能计费）；不发送对话消息 |
| settings/page/26 | performance | 性能 | 设置→通用→性能 | 性能模式（自动/完整/轻量）、刷新率（自动/最高/系统）、帧缓存、界面效果（玻璃模糊、界面动效、灵动动效）、动效细节（渐进边缘模糊/思考文字扫光/文字乱序出场/弹出工具栏动效）、效果跟随性能模式；行 refresh-rate/blur/animations/fluid-motion/progressive-blur/text-shimmer/text-scramble/dynamic-toolbar | 否 | 测量前后须记录并保持本页开关不变（只读口径） |
| settings/page/27 | background | 后台运行 | 设置→通用→后台运行 | 后台运行、增强保活、系统电池优化、保持在线（保留引擎运行中通知/在最近任务里锁定）、静音音频保护、后台定位保护、各品牌步骤、去设置 | 否 | 会跳到系统设置页；不得改系统设置 |
| settings/page/28 | systemAccess | 系统权限 | 设置→通用→系统权限 | 各项功能用到的系统权限列表、去设置、AccessItemPage（权限说明与跳转，见 settings/systemaccess/01） | 否 | 跳系统设置，不得改系统设置 |
| settings/page/29 | privacy | 隐私与分享 | 设置→通用→隐私与分享 | 分享配置（→ProfileShareSheet）、发送匿名使用统计、向 DeepSeek 上传对话日志、清除已保存的密钥、文字识别（本机识别/Google SDK 统计说明）、数据；行 share-config/usage-stats/chat-log-upload | 否 | 「分享配置」→other/share_code/01 |
| settings/page/30 | sharedLinks | 我的分享链接 | 设置→通用→隐私与分享→我的分享链接 | HostedLinksPage：链接列表（永久有效/已过期/今天到期/明天到期）、复制链接、删除、撤销、重试 | 否 | 子页 HostedLinksPage |
| settings/page/31 | engine | 本机引擎 | 设置→主机→本机引擎；或 抽屉安全模式条→去引擎页 | EngineScreen：状态（运行中·地址/安全模式/已停止/启动失败）、启动、停止、重启、停用第三方插件并重启、日志、更多、运行信息与问题反馈、运行环境（版本/架构）、重置运行环境（保留界面配置和技能/保留已装插件和设置/删除并重置）、网页版（**内嵌 WebView（非原生内容）**：打开 LocalWebScreen，只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染）；行 auto-start/auto-safe/safe-mode/workspace-recovery/saf-*/engine-reset/engine-uninstall | 否 | 重置类按钮有破坏性，测量时只记录不点击 |
| settings/page/32 | remote | 远程主机 | 设置→主机→远程主机；或 切换主机→管理远程主机；或 全部功能→远程主机 | RemoteScreen：刷新主机列表、SSH 主机、连接设置、更多、已登录的设备、网页版远程控制台、退出、主机列表、登录 DSH Remote、自建中继地址/令牌、保存、移除主机、切回本机、重新连接、重新信任、网络详情；子页见 settings/remote/01~24 | 否 | 子页已拆：SessionBackupPage、DevicesPage、RemotePairingPage、SshHostFormPage、HostKeyDialog、RelayTrustDialog、SelfHostedLoginSheet、AgentsPage 及 Agent 设置/自定义 Agent/API 配置/指令文件/扩展与指令/登录/模型渠道/RemoteWebPage/_AddAgentSheet/_AgentChannelSheet/_CustomCliPathSheet/_ManualAgentPathSheet/_EditComputerDialog/_GatewaySheet/_ProviderLoginPage |
| settings/page/33 | engineParams | 引擎参数 | 设置→主机→引擎参数 | EngineSettingsHubPage：运行、插件、{count} 层、重试、插件清单读取失败；子页见 settings/engineparams/01~10 及 features/plugins/05、13 | 否 | 含子页 GeneralSettingsPage、EngineSettingsPage、SchemaDocumentationSheet、字段编辑 sheet（Secret/Dict/List/Number/Text/Bitset/Sequence）、PluginConfigPage、PluginInventoryPage |
| settings/page/34 | subagent | 子代理 | 设置→主机→引擎参数→子代理 | 运行限制（最大递归深度）、模型选择、至少保留一个模型、接入模型、{provider} · 当前不可用 | 否 | 子页 SubagentSettingsPage |
| settings/page/35 | agentLoop | Agent 循环 | 设置→主机→引擎参数→Agent 循环 | 人设（系统提示最前/最后）、命令执行、更多、保存 | 否 | 子页 AgentLoopSettingsPage |
| settings/page/36 | shell | 命令执行 | 设置→主机→引擎参数→命令执行 | 命令超时（command-timeout）、更多、保存 | 否 | 子页 ShellSettingsPage |
| settings/page/37 | pluginInventory | 插件清单 | 设置→主机→引擎参数→插件清单 | PluginInventoryPage：搜索插件、全局插件、Agent 预设、标准/精简、系统组件、来源、版本、禁用条件、插件详情、设置、重试 | 否 | 见 features/plugins/05、06；第三方插件配置内容排除 |
| settings/page/38 | allFeatures | 全部功能 | ☰→全部功能（设置内无行 row:false）；或 快捷入口→全部功能 | AllFeaturesPage：全部功能、全部设置、网页版的功能也都在这里、先打开一个对话、在网页版打开、当前打开的对话、未命名对话、还没打开对话；条目→features 分组各页 | 条件 | 条目按目录；点击网页版条目在内嵌网页打开 |
| settings/page/39 | diagnostics | 诊断 | 设置→帮助与关于→诊断 | DiagnosticsPage：运行环境（状态/架构/内置版本/已安装版本/错误）、连接（地址/客户端/已设置/未设置）、导出（复制诊断信息、让 AI 看诊断）、自动故障分析（默认关闭、同意并开启、查看最新分析对话、恢复本地记录）、键盘几何（导出最近键盘几何、采集本次日志）、采集状态提示 | 条件 | 「让 AI 看诊断」「自动故障分析」会向当前模型发送脱敏信息（耗 token，须先确认模型为商汤小浣熊最低档） |
| settings/page/40 | about | 关于 | 设置→帮助与关于→关于 | AboutPage：版本、检查更新（→UpdateSheet）、自动检查更新、给 DSH Go 点个 star、开源许可、DSH Go 原作者/个人网站/B站主页/X 主页/GitHub 主页、敲十下彩蛋（鲸屿卡片/藏品）；行 version/update-check/update-auto/star/licenses；子页 settings/about/01~06 | 否 | 含子页/弹层 UpdateSheet、StarPromptDialog、WhaleIslandStageSheet、WhaleIslandPosterSheet、EasterEggTicketDialog、EasterEggCabinetSheet |
| settings/page/41 | account | 账号 | 设置→顶部账号概览卡；或 搜索「账号」 | AccountPage：DeepSeek 账号（已登录/余额/去充值/用量明细/充值余额/赠送余额/登录后无需 API Key/用 DeepSeek 账号登录/退出登录）、API Key（未设置/更换 Key/清除/清除 API Key？）、刷新、重试；行 account | 否 | 退出登录会中断正在使用账号模型的任务 |
| settings/search/01 | —（设置搜索页） | 设置搜索 | ☰ 长按设置键；或 快捷入口→搜索设置；或 hub→搜索设置 | 输入框「搜索设置」、常用、最近、结果条目、问 AI：「{query}」 | 条件 | 「问 AI」调用模型（耗 token）；搜到条目直接跳转设置页 |
| settings/hub/extra-01 | hub 账号概览卡 | 账号概览 | hub 顶部 | DeepSeek 账号（已登录/正在登录…/余额 {amount}/余额不足/登录 DeepSeek 账号/填写 Key 后即可对话/DeepSeek API Key/Key 无效/未设置 API Key）、远程主机：{name}，{status}、本机引擎 | 否 | 点账号卡→account 页；点引擎卡→engine 页 |
| settings/hub/extra-02 | — | hub 其他行 | hub | 开机自动启动、重新打开安装向导、新版 API、问 AI、搜索设置、语言/对话字号/完成后收起过程/使用帮助/社区/Agent | 否 | 「重新打开安装向导」→shell/onboarding；「社区」→社区页 |
| settings/appearance/extra-01 | — | 主题工坊/主题包/图标选择等弹层 | 设置→外观→主题→对应行 | ThemeStudioSheet（配色/明暗/预览/JSON/问题）、ThemePacksSection、AppIconPicker、IconShortcutSheet、WallpaperSection、LaunchScreenSection | 否 | 子页/弹层已拆为 settings/appearance/01~14 |

### 3.1 设置子页与弹层（settings/<子组>，逐页独立编号）

> 这些是 SettingsPageId 页面内可导航到的独立子页/弹层，原 main 表行内不再打包；每条同样须按 protocol §8 采集逐帧数据。

| 编号 | 名称 | 入口路径 | 控件定位/主要行 | 耗token | 备注 |
|---|---|---|---|---|---|
| settings/models/01 | 渠道详情 ProviderDetailPage | 设置→AI→模型→点某渠道 | 渠道名称、测试连接、编辑、删除渠道、模型列表、{count} 个模型、网页版配置提示 | 否 | 子页；删除渠道为破坏性按钮只记录不点 |
| settings/models/02 | 添加/编辑渠道 ProviderFormPage | 设置→AI→模型→添加渠道/编辑 | 名称、兼容协议、API Key、请求头、模型、获取模型、手动添加模型、模型 ID、搜索模型、全选、添加 N 个模型、保存 | 否 | 表单；不保存测试数据 |
| settings/models/03 | 选择模型 sheet ModelPickerSheet | 添加/编辑渠道→获取模型→选择模型 | 搜索模型、模型候选列表、已添加、添加 {count} 个模型 | 否 | 组件 ModelPickerSheet |
| settings/models/04 | 模型页 ProviderModelPage | 设置→AI→模型→渠道→点某模型 | 模型 ID、上下文、参数、保存 | 否 | 组件 ProviderModelPage；只读查看，不改配置 |
| settings/models/05 | 上下文覆盖 ModelContextPage | 渠道详情/模型页→上下文覆盖 | 上下文覆盖输入框、留空用渠道默认值、保存 | 否 | 组件 ModelContextPage |
| settings/models/06 | 订阅详情 SubscriptionPage | 设置→AI→模型→订阅→点某订阅账号 | 账号、已登录/未登录、订阅模型目录、默认标记、退出登录、重新登录 | 否 | 已登录账号/订阅模型/退出登录；退出登录为破坏性按钮只记录不点 |
| settings/models/07 | 订阅登录 sheet SubscriptionLoginSheet | 模型→订阅→登录 {provider} | 登录说明、取消、重新登录 | 否 | 组件 SubscriptionLoginSheet；登录在浏览器完成 |
| settings/models/08 | 模型渠道详情 ModelChannelPage | 设置→AI→模型渠道→点某渠道 | 模型渠道、Key 状态、用它聊天、更新/安装 | 否 | 组件 ModelChannelPage；settings/page/03 子页 |
| settings/presets/01 | 预设编辑页 PresetEditorPage | 设置→AI→个性化→Agent 预设→编辑/新建 | 名称、标识、说明、系统提示、工具、技能、上下文与模式、开始创建/开始更新、保存 | 否 | 子页；保存会改配置，测量只读记录 |
| settings/presets/02 | 预设文档页 _PresetDocumentPage | Agent 预设→查看配置 | 配置文档、关闭 | 否 | 组件 _PresetDocumentPage |
| settings/phone/01 | 手机自检页 PhoneSelfCheckPage | 设置→能力→手机操控→更多设置→自检；或 手机操控页自检入口 | 自检项、通过/失败、重试、去设置 | 否 | Android 专有；本机鸿蒙不可达，记「不可用」 |
| settings/phone/02 | 手机轨迹页 PhoneTracePage | 设置→能力→手机操控→更多设置→轨迹/最近任务 | 轨迹列表、时间、步骤、结果、重试、空态 | 否 | Android 专有；本机不可用 |
| settings/phone/03 | 操作记录页 PhoneActionLogPage | 设置→能力→手机操控→操作记录 | 操作记录列表、时间、动作、结果、清空/重试 | 否 | Android 专有；本机不可用；不点清空 |
| settings/phone/04 | 手机技能详情页 PhoneSkillDetailPage | 设置→能力→手机操控→手机技能→点某技能 | 入口、步骤、容易出错的地方、怎样算办成、什么时候停下交给你、改一改、在对话里用、恢复上一版、删除技能、最近几次 | 条件 | Android 专有；「在对话里用」耗 token；删除技能只记录不点 |
| settings/phone/05 | 手机技能编辑页 PhoneSkillEditPage | 手机技能→改一改/收下/手动添加 | 名字、做什么、参数说明、保存、收下 | 否 | Android 专有；本机不可用 |
| settings/phone/06 | 手机技能回放脚本页 PhoneSkillScriptPage | 手机技能→详情→回放脚本 | 参数、步骤、参数名、不再自动回放、恢复上一版 | 否 | Android 专有；本机不可用 |
| settings/phone/07 | 手机技能回放对话框 PhoneSkillReplayDialog | 手机技能→回放/在对话里用 | 参数输入、开始回放、取消 | 条件 | 组件 PhoneSkillReplayDialog；回放可能驱动手机并耗 token |
| settings/phone/08 | 受限设置引导页 RestrictedSettingsGuidePage | 手机操控→允许受限设置/去设置 | 逐项步骤、去设置、设好了、跳过、看图示 | 否 | Android 专有；只跳系统设置，不改系统设置 |
| settings/phone/09 | 读屏说明 sheet PhoneDisclosureSheet | 手机操控→读屏说明/首次开启 | 读什么、什么时候读、发给谁、默认不做、你随时能停、能做什么、什么时候做 | 否 | 组件 PhoneDisclosureSheet；Android 专有 |
| settings/phone/10 | Skydive 实验室页 SkydiveLabPage | 手机操控→更多设置→Skydive 实验室 | 实验开关、开始/停止、日志、结果、返回 | 否 | Android 专有；本机不可用；只读记录 |
| settings/phone/11 | 操作模型选择 sheet PhoneOperatorModelPicker | 手机操控→操作模型 | 模型列表、选择、取消 | 否 | 组件 PhoneOperatorModelPicker；Android 专有 |
| settings/phone/12 | 当前屏幕文字 sheet ScreenTextSheet | 手机操控/对话→读一下当前屏幕 | 屏幕文字内容、复制、关闭 | 否 | 组件 ScreenTextSheet；Android 专有 |
| settings/phone/13 | 后台确认与返回引导 PhoneBackgroundGuidePage | 手机操控→后台确认与返回 | 步骤说明、去设置、返回 | 否 | Android 专有；含后台屏预览 BackgroundPreview、无障碍恢复 sheet A11yRestoreSheet |
| settings/phone/14 | 实时查看后台屏对话框 PhoneBackgroundPreviewDialog | 设置→能力→手机操控→不打扰模式→实时查看后台屏→查看后台屏/预览任务 {taskId} | 标题「实时查看后台屏」、说明「仅预览可见时取帧，画面只留本机，仅供查看不可点按」、等待后台屏的新画面、画面暂不可预览或受到保护、任务已结束或预览已关闭、正在预览另一任务、关闭 | 否 | 组件 PhoneBackgroundPreviewDialog（ui/phone/background_preview.dart）；Android 14+ 专有；本机鸿蒙不可达，记「不可用」 |
| settings/systemactions/01 | 操作记录页 SystemActionsLogPage | 设置→能力→系统操作→最近操作/操作记录 | 操作记录列表、时间、动作、结果、空态、清空/重试 | 否 | 鸿蒙专有；不点清空 |
| settings/systemactions/02 | 轮到你来操作 sheet HandoffSheet | 系统操作执行中 AI 请求人工处理时（SystemActionsHost 弹出） | 标题「轮到你来操作」、原因说明、提示「处理完切回 DSH Go 点继续…」、停止、继续 | 条件 | 组件 HandoffSheet（ui/phone/system_actions_host.dart）；「继续」会通知 AI 继续（耗 token），只记录不点 |
| settings/media/01 | 媒体服务详情 MediaServiceDetailPage | 设置→能力→图像与视频→点某服务/添加服务 | API Key、复用密钥、开启、图像、视频、模型、API 根地址、服务商标识、凭据名、返回格式、检查已保存配置、删除服务 | 否 | 子页；删除服务只记录不点 |
| settings/media/02 | API 根地址 sheet MediaUrlSheet | 图像与视频→添加服务/API 根地址 | API 根地址输入框、信任目标并继续、取消 | 否 | 组件 MediaUrlSheet |
| settings/appearance/01 | 主题工坊 sheet ThemeStudioSheet | 设置→外观→主题→主题工坊 | 配色、明暗、预览、JSON、问题、保存、恢复默认 | 否 | 组件 ThemeStudioSheet |
| settings/appearance/02 | 主题配色编辑 sheet ThemeStudioColorsSheet | 主题工坊→自定义配色 | 色板、颜色选择器、保存、取消 | 否 | 组件 ThemeStudioColorsSheet |
| settings/appearance/03 | 主题 JSON 编辑 sheet ThemeStudioJsonSheet | 主题工坊→JSON | JSON 输入框、保存、恢复默认、取消 | 否 | 组件 ThemeStudioJsonSheet |
| settings/appearance/04 | 桌面图标选择 AppIconPicker | 设置→外观→主题→桌面图标 | 图标网格、应用、取消 | 否 | 组件 AppIconPicker；不改系统图标 |
| settings/appearance/05 | 图片快捷方式 sheet IconShortcutSheet | 设置→外观→主题→图片快捷方式 | 图片选择、裁剪/预览、保存、取消 | 否 | 组件 IconShortcutSheet |
| settings/appearance/06 | 壁纸选择 WallpaperPicker | 设置→外观→主题→壁纸 | 壁纸候选、自定义、提亮/压暗、取消 | 否 | 组件 WallpaperPicker；只读查看 |
| settings/appearance/07 | 壁纸编辑页 WallpaperEditorPage | 主题→壁纸→编辑/自定义 | 拖动、双指缩放、完成、复原、无法读取这张图片 | 否 | 组件 WallpaperEditorPage；不保存测试壁纸 |
| settings/appearance/08 | 壁纸预览页 WallpaperPreviewPage | 主题→壁纸→预览 | 预览、预览·已暂停动态播放、减少动效仅显示首帧、轻量模式仅显示首帧、关闭 | 否 | 组件 WallpaperPreviewPage |
| settings/appearance/09 | 启动画面选择 LaunchScreenPicker | 设置→外观→主题→启动画面 | 启动画面候选、默认、自定义、取消 | 否 | 组件 LaunchScreenPicker |
| settings/appearance/10 | 启动画面预览页 LaunchPreviewPage | 主题→启动画面→预览 | 启动画面预览、关闭 | 否 | 组件 LaunchPreviewPage；只读查看 |
| settings/appearance/11 | 启动画面编辑页 LaunchEditorPage | 主题→启动画面→编辑 | 拖动、双指缩放、完成、复原、无法读取这个文件 | 否 | 组件 LaunchEditorPage；不保存测试改动 |
| settings/appearance/12 | 明暗选择 ThemeModePicker | 设置→外观→主题→明暗 | 浅色、深色、跟随系统、取消 | 否 | 组件 ThemeModePicker；测后恢复原值 |
| settings/appearance/13 | 配色选择 PalettePicker | 设置→外观→主题→配色 | 珊瑚、胭脂、赭石、苔绿、湖蓝、靛紫、自定义、跟随壁纸 | 否 | 组件 PalettePicker；测后恢复原值 |
| settings/appearance/14 | 功能图标选择 TileStylePicker | 设置→外观→主题→功能图标 | 图标风格候选、取消 | 否 | 组件 TileStylePicker；测后恢复原值 |
| settings/pets/01 | 宠物选择器 PetPicker | 设置→外观→宠物→宠物网格；或 宠物菜单→换宠物 | 宠物网格、导入宠物 zip、长按删除、错误提示 | 否 | 组件 PetPicker；删除只记录不点 |
| settings/interface/01 | 快捷入口条目配置 QuickPanelItemsSheet | 设置→通用→界面→显示的入口 | 勾选条目、无选择提示、保存/关闭 | 否 | 组件 QuickPanelItemsSheet；测后恢复原值 |
| settings/interface/02 | 对话字号 sheet _ChatTextSizeSheet | 设置→通用→界面→对话字号 | 字号选项、预览、关闭 | 否 | 组件 _ChatTextSizeSheet；测后恢复原值 |
| settings/systemaccess/01 | 权限说明与跳转页 AccessItemPage | 设置→通用→系统权限→点某项 | 权限说明、去设置、返回 | 否 | 组件 AccessItemPage；只跳系统设置，不改设置 |
| settings/engineparams/01 | 通用设置页 GeneralSettingsPage | 设置→主机→引擎参数→通用设置 | 通用设置、网页版显示、网页版发送、数据、返回 | 否 | 组件 GeneralSettingsPage；只读查看，不改主机配置 |
| settings/engineparams/02 | 引擎参数子页 EngineSettingsPage | 设置→主机→引擎参数→插件/运行/某组 | 参数分组、字段行、保存、恢复默认、搜索设置、没有匹配的设置 | 否 | 组件 EngineSettingsPage；只读记录 |
| settings/engineparams/03 | 参数说明 sheet SchemaDocumentationSheet | 引擎参数/字段说明→查看说明 | 参数文档、关闭 | 否 | 组件 SchemaDocumentationSheet |
| settings/engineparams/04 | 密钥字段 sheet SecretFieldSheet | 引擎参数→某密钥字段 | 输入框、显示/隐藏、保存、取消 | 否 | 组件 SecretFieldSheet；不输入/不保存密钥 |
| settings/engineparams/05 | 字典字段 sheet DictFieldSheet | 引擎参数→某字典字段 | 键值行、添加、删除、保存、取消 | 否 | 组件 DictFieldSheet |
| settings/engineparams/06 | 列表字段 sheet ListFieldSheet | 引擎参数→某列表字段 | 列表项、添加、删除、排序、保存、取消 | 否 | 组件 ListFieldSheet |
| settings/engineparams/07 | 数值字段 sheet NumberFieldSheet | 引擎参数→某数值字段 | 数值输入、校验提示、保存、取消 | 否 | 组件 NumberFieldSheet |
| settings/engineparams/08 | 文本字段 sheet TextFieldSheet | 引擎参数→某文本字段 | 文本输入、保存、取消 | 否 | 组件 TextFieldSheet |
| settings/engineparams/09 | 位集字段 sheet BitsetFieldSheet | 引擎参数→某开关组字段 | 多选开关、保存、取消 | 否 | 组件 BitsetFieldSheet |
| settings/engineparams/10 | 序列字段 sheet SequenceFieldSheet | 引擎参数→某序列字段 | 序列项、添加、删除、保存、取消 | 否 | 组件 SequenceFieldSheet |
| settings/remote/01 | 对话备份 SessionBackupPage | 设置→主机→远程主机→对话备份；或 对话详情→备份 | 备份列表、新建备份、恢复、删除、导出、导入、最近备份、空态 | 否 | 子页；恢复/删除只记录不点 |
| settings/remote/02 | 已登录的设备 DevicesPage | 设置→主机→远程主机→已登录的设备 | 设备列表、设备名称、最后在线、退出登录、移除设备 | 否 | 子页；移除/退出只记录不点 |
| settings/remote/03 | 扫码配对电脑 RemotePairingPage | 设置→主机→远程主机→扫码配对/登录 DSH Remote | 扫码框、配对码、复制、配对步骤、手动输入、取消 | 否 | 子页；不实际配对 |
| settings/remote/04 | 添加/编辑 SSH 主机 SshHostFormPage | 设置→主机→远程主机→SSH 主机/添加主机 | 名称、主机、端口、用户名、密码/密钥、保存、测试连接、删除 | 否 | 子页；不保存测试主机 |
| settings/remote/05 | 主机指纹确认 HostKeyDialog | 首次连接 SSH 主机→指纹确认 | 指纹原文、信任并继续、取消 | 否 | 组件 HostKeyDialog |
| settings/remote/06 | 中继信任确认 RelayTrustDialog | 连接自建中继→信任确认 | 中继地址、指纹、信任、取消 | 否 | 组件 RelayTrustDialog |
| settings/remote/07 | 自建中继登录 SelfHostedLoginSheet | 设置→远程主机→自建中继→登录 | 地址、令牌、登录、取消 | 否 | 组件 SelfHostedLoginSheet；不输入真实令牌 |
| settings/remote/08 | Agent 引擎 AgentsPage | 设置→主机→远程主机→Agent 引擎；或 全部功能→Agent 引擎 | Agent 列表、添加 Agent、状态、设置、登录、自定义 Agent、API 配置 | 否 | 子页；Agent 列表/入口 |
| settings/remote/09 | Agent 设置 AgentSettingsPage | Agent 引擎→某 Agent→设置 | 名称、地址、模型、工具、权限、保存 | 否 | 子页；不保存 |
| settings/remote/10 | 自定义 Agent AgentCustomAgentsPage | Agent 引擎→自定义 Agent | 自定义 Agent 列表、新建、编辑、删除 | 否 | 子页 |
| settings/remote/11 | API 配置 AgentApiKeysPage | Agent 引擎→API 配置 | API 地址列表、添加地址/Key、编辑、删除 | 否 | 子页；不输入/不保存 Key |
| settings/remote/12 | 添加/编辑地址/Key AgentApiKeyFormPage | API 配置→添加/编辑 | 名称、Base URL、API Key、模型、保存、取消 | 否 | 子页；不保存 |
| settings/remote/13 | 指令文件 AgentInstructionFilePage | Agent 引擎→指令文件 | 指令文件列表、编辑、保存、重置 | 否 | 子页；不保存 |
| settings/remote/14 | 扩展与指令 AgentInventoryPage | Agent 引擎→扩展与指令 | MCP、技能、指令文件、安装/启用/删除 | 否 | 子页；第三方插件内容排除 |
| settings/remote/15 | 登录 Agent AgentSignInPage | Agent 引擎→登录 Agent/登录 | 登录方式、账号、密码/令牌、登录、取消 | 否 | 子页；不提交登录 |
| settings/remote/16 | Agent 模型渠道 AgentProvidersPage | Agent 引擎→模型渠道/API 配置 | 渠道列表、添加渠道、模型列表、登录/退出、保存 | 否 | 子页；不保存 |
| settings/remote/17 | 网页版远程控制台 RemoteWebPage | 设置→主机→远程主机→网页版远程控制台 | 内嵌网页、地址栏、刷新、复制地址、打开浏览器 | 否 | 子页；**内嵌 WebView（非原生内容）**：只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染；仅记录地址与加载状态 |
| settings/remote/18 | 添加 Agent sheet _AddAgentSheet | 设置→主机→远程主机→Agent 引擎→自定义 Agent→添加 Agent | 标题「添加 Agent」、预设（Claude Code/Codex 等）、名称、命令、预览解析、保存/取消、错误提示 | 否 | 不保存 |
| settings/remote/19 | 切换渠道 sheet _AgentChannelSheet | 外部 Agent 聊天页渠道胶囊/Agent 对话面板→切换渠道；或 Agent 引擎→模型渠道 | 标题「{agent} 走哪条路」/「切换渠道」、官方登录（OAuth）状态、自定义与第三方渠道列表（网关/直连）、管理与新增渠道、重试、不支持 | 否 | 切换渠道会改变 Agent 运行渠道；只读记录，不切换 |
| settings/remote/20 | 自定义 CLI 路径 sheet _CustomCliPathSheet | Agent 引擎→某 Agent→自定义 CLI 路径 | 标题「自定义 CLI 路径」、提示、路径输入框、浏览、保存、恢复自动检测、错误提示 | 否 | 不保存 |
| settings/remote/21 | 手动配置 CLI 路径 sheet _ManualAgentPathSheet | Agent 引擎/Agent 设置→检测失败→手动指定路径 | 标题、Agent 选择（Claude Code/Codex/Antigravity/Gemini CLI/OpenCode/Qwen Code/Pi）、路径输入框、浏览、保存、恢复自动检测 | 否 | 不保存 |
| settings/remote/22 | 编辑电脑对话框 _EditComputerDialog | 设置→主机→远程主机→已配对电脑→编辑（名称/中继） | 标题（电脑名）、名称、自建中继地址、中继令牌、清除令牌、保存/移除电脑/取消 | 否 | 不保存/不移除 |
| settings/remote/23 | 本地网关 sheet _GatewaySheet | 设置→主机→远程主机→模型渠道→本地网关 | 标题「本地网关」、状态摘要（地址/端口/路由数/跨协议/故障转移）、路由列表（Agent、渠道、直连/网关、延迟、请求数）、还没有 Agent 经过网关、重试 | 否 | 只读查看 |
| settings/remote/24 | 连接 Agent 服务商登录页 _ProviderLoginPage（ProviderLoginPage） | Agent 引擎→模型渠道/API 配置→某服务商→连接 | 标题「连接 {name}」、状态（启动中/等待/完成/失败）、登录链接/复制、验证码/Key 输入、提交、取消、重试 | 否 | 不提交登录/不填 Key；真实登录会打开浏览器/写凭据 |
| settings/about/01 | 检查更新 sheet UpdateSheet | 设置→帮助与关于→关于→检查更新；或 聊天页检查更新 | 已是最新版本、暂时检查不了更新、下载中、下载中断、校验失败、安装、导出安装包、安装路线（Shizuku/ADB） | 否 | 组件 UpdateSheet；不执行安装/导出 |
| settings/about/02 | Star 提示弹窗 StarPromptDialog | 设置→关于→给 DSH Go 点个 star；或里程碑触发 | 去 GitHub 点 Star、已经点过啦、下次再说 | 否 | 组件 StarPromptDialog；不点去 GitHub |
| settings/about/03 | 鲸屿舞台 sheet WhaleIslandStageSheet | 设置→关于→敲十下/藏品→鲸屿卡片 | 连接 GitHub 核验 Star、点好啦，再验一次、立即核验、同步鲸屿编号、全览/小鲸鱼/铭牌/深夜/落日/清晨 | 否 | 需 GitHub 登录核验；不提交 |
| settings/about/04 | 鲸屿海报 sheet WhaleIslandPosterSheet | 鲸屿舞台→海报/卡片 | 卡片配色、保存到相册、分享卡片、关闭 | 否 | 不保存/不分享 |
| settings/about/05 | 船票弹层 EasterEggTicketDialog | 设置→关于→敲十下→船票 | DEEP-SEA SONAR · 秘密频道、相逢日、航行版本、收好船票 | 否 | 组件 EasterEggTicketDialog |
| settings/about/06 | 深海藏品匣 EasterEggCabinetSheet | 设置→关于→敲十下→打开深海藏品匣 | 点亮藏品、星海同行者、敲烟囱的人、线索、关闭 | 否 | 组件 EasterEggCabinetSheet |

## 4. features 分组（feature_catalog.dart 全部 29 个 id 及打开的子页面）

入口总则：☰ → 身份栏「全部功能」→ AllFeaturesPage（settings/page/38）。目录分节：当前对话（session-detail、artifacts、files、terminal、export、jobs、plan-goal、skills、subagents、reference）、自动化（schedules）、插件（plugins、cordis、hive、agent-team、cot-translation、voice-input + 宿主插件面板/画布）、社区与分享（forum、community、ds-bot、share-profile）、工具（search、workspaces、web）、设置（models、permission、phone/system-actions、remote）。HarmonyOS 用 system-actions 替换 phone（feature_catalog._sectionsWithoutAndroid）。

> 范围：本组 29 个 feature_catalog id 对应页面全部照测（含内置/官方插件管理页与官方连接器/MCP 页面）；**由第三方插件动态提供的面板/画布/设置内容排除，不建 checklist 行**（见顶部范围边界）。逐帧数据按 protocol §8 强制采集。

| 编号 | feature id | 名称 | 入口路径 | 打开的子页/控件 | 耗token | 备注 |
|---|---|---|---|---|---|---|
| features/catalog/01 | session-detail | 对话详情 | 全部功能→当前对话→对话详情；或点聊天页标题 | SessionDetailPage（标签：轨迹/改动/文件/进度/上下文/子代理/后台/插件）；见 session/detail/01~19 | 否 | needsSession、requiresDsh；action 打开 SessionDetailPage；插件 tab 第三方内容排除 |
| features/catalog/02 | artifacts | 产出的文件 | 全部功能→当前对话→产出的文件 | SessionArtifactsPage：交付/生成分组、第 N 轮·交付/生成、全部 N 个、空态「还没有产出文件」；ArtifactPreviewPage 见 features/artifacts/01 | 否 | needsSession；native SessionArtifactsPage |
| features/catalog/03 | files | 文件 | 全部功能→当前对话→文件 | WorkspaceFilesPage：文件树、文件预览（FilePreviewPage 见 session/detail/18）、返回、更多操作、搜索文件、复制路径 | 否 | needsSession；native WorkspaceFilesPage |
| features/catalog/04 | terminal | 终端 | 全部功能→当前对话→终端 | TerminalPage：新建终端、选择 Shell、重命名终端、关闭终端、粘贴、唤起键盘、更多、Root 终端、返回；提示「这个连接用不了终端」等 | 否 | needsSession；SSH 主机可用交互终端 |
| features/catalog/05 | export | 导出对话日志 | 全部功能→当前对话→导出对话日志 | SessionExportPage：分享、保存到文件、存到「文件」/存到「下载」、选择保存位置、已存到 {path}、含对话和子代理全部记录与附件 | 否 | needsSession；DSH Remote 中转时不可用 |
| features/catalog/06 | jobs | 后台任务 | 全部功能→当前对话→后台任务 | JobsPage：进行中/已结束·N、停止这个任务？、任务输出→JobOutputPage（见 features/jobs/01） | 否 | needsSession；引擎重启后清空 |
| features/catalog/07 | plan-goal | 目标与待办 | 全部功能→当前对话→目标与待办 | SessionDetailPage(progress tab)：目标、待办（未开始/进行中/已完成/受阻）、计划模式、每轮用量、命中 {percent} | 否 | needsSession；action 打开 SessionDetailPage(tab: progress) |
| features/catalog/08 | skills | 技能 | 全部功能→当前对话→技能 | SkillsPage：技能列表、适用：{usage}、仅手动、放进 .dsh/skills、来自项目和 ~/.dsh 的 skills 目录、重试 | 否 | needsSession；native SkillsPage |
| features/catalog/09 | subagents | 子代理 | 全部功能→当前对话→子代理 | SessionDetailPage(subagents tab)：派活记录、没有派出子代理、失败/取消/拒绝 | 否 | needsSession；action 打开 SessionDetailPage(tab: subagents) |
| features/catalog/10 | reference | 引用 | 全部功能→当前对话→引用 | 返回聊天并在输入框使用 @（提及面板：工作区文件/别的对话） | 否 | action _backToChat |
| features/catalog/11 | schedules | 自动化任务 | 全部功能→自动化→自动化任务 | SchedulesPage：搜索任务、全部/已开启/已结束、新建任务、运行记录、立即运行、删除任务；子页 features/schedules/01~03 | 条件 | 「立即运行」会向关联对话发送指令（耗 token）；requiresDsh |
| features/catalog/12 | plugins | 插件 | 全部功能→插件→插件；或 设置→能力→插件 | PluginsScreen：已安装/插件市场/安装/从本地导入 .tgz/管理/刷新；子页 features/plugins/01~22（含连接器与 MCP、插件配置/问题页、_NativeCanvasSheet/_NativePromptSheet） | 否 | requiresDsh；内置插件管理/官方连接器照测；第三方插件面板/画布/设置内容排除 |
| features/catalog/13 | cordis | Cordis | 全部功能→插件→Cordis | CordisPage：动态插件·引擎重启后清空、当前对话/其他对话、还没有动态插件、重试 | 否 | requiresDsh；DSH Remote 中转不可用 |
| features/catalog/14 | hive | 蜂巢 | 全部功能→插件→蜂巢；或 切换主机→蜂巢 | HivePage：{devices} 台设备 · {agents} 个 Agent · {busy} 个在忙、拉一个群、正在进行、群、动态；子页 features/hive/01~06 | 条件 | 进入房间/拉群会调 Agent（耗 token）；native HivePage |
| features/catalog/15 | agent-team | 智能体团队 | 全部功能→插件→智能体团队 | TeamPage：开启团队模式/关闭团队模式、成员、任务（待办/进行中/完成/未分配）、团队记录/消息、在对话里请 AI 组建团队 | 条件 | 开启团队后主智能体会招募队友（耗 token）；requiresDsh |
| features/catalog/16 | cot-translation | 思考翻译 | 全部功能→插件→思考翻译 | BundleSheet（@deepseek-ai/dsh-experimental-cot-translation-bundle，见 features/plugins/03）：安装/启用/设置/管理；缺失时提示插件缺失 | 否 | action _bundleSheet；requiresDsh；内置插件包照测 |
| features/catalog/17 | voice-input | 语音输入 | 全部功能→插件→语音输入 | 返回聊天；输入框麦克风「语音输入/停止语音输入」；正在聆听/转写 | 条件 | action _backToChat；转写后发送才耗 token |
| features/catalog/18 | forum | 论坛 | 全部功能→社区与分享→论坛 | ForumHomePage（最新/热门/发帖/搜索/通知/登录论坛）；子页 features/forum/01~07（ForumTopicPage/ForumSearchPage/ForumNotificationsPage/ForumAccountSheet/ForumSettingsSheet/ForumComposerSheet） | 条件 | 发帖/回复/点赞需登录并提交内容；发帖会触发审核；不实际提交内容 |
| features/catalog/19 | community | 社区 | 全部功能→社区与分享→社区 | CommunityPage：交流群（点群→CommunityGroupSheet，见 features/community/01）、论坛（→ForumHomePage）、DSH Go 项目主页、开源项目、插件目录（DSH Market Pro/dshfind）、精选插件、玩法、更新动态 | 否 | native communityPage() |
| features/catalog/20 | ds-bot | DS Bot | 全部功能→社区与分享→DS Bot | BotsPage：新建 Bot、新建群聊、主 Bot、{count} 条未读、等你回答/选模型；子页 features/bots/01~11（BotChatPage/BotDetailsPage/BotRecordPage/NewBotPage/RoomChatPage/RoomDetailsPage/NewRoomSheet/RoomRelayLimitSheet/WorkingFolderSheet/RoomFullTextSheet） | 是 | 与 Bot/群聊对话会调用模型（耗 token）；经中转连接时不可用；不发送消息 |
| features/catalog/21 | share-profile | 分享配置 | 全部功能→社区与分享→分享配置 | ProfileShareSheet：设置/插件/创意工坊作品/技能/个人偏好多选、下一步、生成二维码/以文件分享、我的桌搭、合集名称、分享桌搭 | 否 | action showShareProfileSheet |
| features/catalog/22 | search | 搜索对话 | 全部功能→工具→搜索对话 | SessionSearchPage：搜索框、已归档、按标题/按内容（含已归档）、恢复并打开、搜索「{name}」上的对话、正在搜索消息内容… | 否 | action 打开搜索并跳转会话；requiresDsh |
| features/catalog/23 | workspaces | 工作区 | 全部功能→工具→工作区 | WorkspacesPage：添加工作区、工作区列表、{count} 个工作区、重试 | 否 | native WorkspacesPage；requiresDsh |
| features/catalog/24 | web | 网页版 | 全部功能→工具→网页版 | 内嵌 DshWebTarget（DSH 官方网页版，WebViewPage/LocalWebScreen 承载）：网页版界面、登录、会话等官方页面 | 条件 | **内嵌 WebView（非原生内容）**：只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染；网页版内发送消息会耗 token；requiresDsh |
| features/catalog/25 | models | 模型 | 全部功能→设置→模型；或 设置→AI→模型 | ProvidersPage（见 settings/page/02）；子页 settings/models/01~08 | 否 | requiresDsh |
| features/catalog/26 | permission | 权限 | 全部功能→设置→权限；或 设置→AI→权限 | PermissionPage（见 settings/page/04） | 否 | requiresDsh |
| features/catalog/27 | phone | 手机操控 | 全部功能→设置→手机操控（Android 显示；鸿蒙替换为 system-actions） | PhoneControlScreen（见 settings/page/08） | 否 | Android 专用；鸿蒙使用 system-actions |
| features/catalog/28 | remote | 远程主机 | 全部功能→设置→远程主机；或 设置→主机→远程主机 | RemoteScreen（见 settings/page/32）；子页 settings/remote/01~24 | 否 | native RemoteScreen |
| features/catalog/29 | system-actions | 系统操作 | 全部功能→设置→系统操作（鸿蒙显示） | SystemActionsPage + SystemActionsLogPage（见 settings/page/09） | 否 | 鸿蒙专用（androidSystemFeaturesProvider 替换 phone） |
| features/plugin-panel/01 | plugin-panel:<pkg>#<cell> | 插件面板（第三方插件，排除） | 全部功能→插件→（宿主插件追加） | PluginSeatPage 或 DshWebTarget；条目标题/来源 | 不适用 | **排除（第三方插件页面，不测）**：由 seatPlan 动态追加，非原生应用界面；不建 checklist 行、不采集逐帧；仅内置/官方插件页面照测（PluginSeatPage 容器见 features/plugins/04） |
| features/plugin-canvas/01 | plugin-canvas:<pkg>#<id> | 离线插件画布（第三方插件，排除） | 全部功能→插件→（原生画布） | openNativeCanvas 打开原生画布 | 不适用 | **排除（第三方插件页面，不测）**：由 nativeCanvases 动态追加；不建 checklist 行、不采集逐帧 |
| features/plugins/01 | PluginsScreen | 插件管理页（已安装/市场） | 设置→能力→插件；或 全部功能→插件→插件 | 刷新、已安装、插件市场、安装、从本地导入（.tgz）、管理、重试、安全模式提示 | 否 | 内置页面照测；第三方插件条目内容排除，只记录其存在 |
| features/plugins/02 | MarketPluginSheet | 插件市场详情 sheet | 插件管理→插件市场→点某插件 | 版本、来源、分享插件、安装、更新、卸载、启用、设置、管理 | 否 | 内置插件照测；第三方插件卸载/停用等破坏性按钮只记录不点；插件自带设置页第三方内容排除 |
| features/plugins/03 | BundleSheet | 官方插件包详情 sheet | 全部功能→插件→思考翻译；或 插件管理→官方插件包 | 安装、启用、设置、管理；缺失时提示插件缺失 | 否 | 官方内置插件包照测；设置内容中第三方部分排除 |
| features/plugins/04 | PluginSeatPage | 插件面板容器页 | 插件管理/插件面板入口 | 插件面板标题、来源、返回；内置插件面板内容 | 否 | 仅测内置/官方插件面板；第三方插件面板排除（features/plugin-panel/01 不测） |
| features/plugins/05 | PluginInventoryPage | 插件清单页 | 设置→主机→引擎参数→插件清单；或 插件管理→插件清单 | 搜索插件、全局插件、Agent 预设、标准/精简、系统组件、来源、版本、禁用条件、插件详情、设置、重试 | 否 | 内置清单页照测；第三方插件配置内容排除 |
| features/plugins/06 | InventorySheet | 插件详情 sheet | 插件清单→点某插件 | 插件详情、来源、版本、设置、禁用条件、关闭 | 否 | 仅内置插件详情；第三方插件详情内容排除 |
| features/plugins/07 | ConnectorsPage | 连接器与 MCP | 设置→能力→插件→已安装（搜索为空时）→「连接器与 MCP」；或 全部功能→插件→插件→连接器与 MCP | 标题「连接器与 MCP」；账号（官方连接器登录）；MCP 服务器（已连接/连接中/需要授权/缺少凭据/出错了/已停止/已关闭）；添加 MCP 服务器、从 Codex / Claude Code 导入、添加到主机设置、更多操作（测试连接/重启/编辑）、重试、空态 | 否 | 官方连接器与主机 MCP 页面照测；点开连接器只记录登录页不实际登录；不删除/不重启他人配置 |
| features/plugins/08 | McpServerFormPage | 添加/编辑 MCP 服务器页 | 连接器与 MCP→添加 MCP 服务器；或 点 MCP 服务器→编辑 | 名称、连接方式（远程地址/本地命令）、地址、认证（无/令牌/OAuth）、Client ID、Scope、登录、请求头、命令、参数、工作目录、环境变量、高级、测试连接、重启、删除服务器、保存 | 否 | 表单只读查看；不保存测试服务器、不删除已有服务器 |
| features/plugins/09 | McpServerAdvancedPage | MCP 高级设置页 | MCP 服务器表单→高级 | 工具加载、超时、断线重连、保存、只读提示、重试 | 否 | 子页；只读查看 |
| features/plugins/10 | McpHostServerFormPage | 添加到主机设置 MCP 页 | 连接器与 MCP→添加到主机设置 | 名称、启用、连接方式、地址、请求头、命令、参数、环境变量、工作目录、OAuth 选项、测试连接、重启、删除服务器、保存 | 否 | 写主机设置表单；不保存 |
| features/plugins/11 | McpImportSheet | 导入 MCP 服务器 sheet | 连接器与 MCP→从 Codex / Claude Code 导入 | 导入说明、来源文件/项目列表、导入 {count} 个、完成、空态、错误提示 | 否 | 组件 McpImportSheet；不实际导入 |
| features/plugins/12 | McpProbeSheet | 测试连接结果 sheet | MCP 服务器→测试连接 | 连接结果、工具列表/数量、错误信息、关闭 | 否 | 组件 McpProbeSheet；只记录结果 |
| features/plugins/13 | PluginConfigPage | 插件设置页 | 设置→主机→引擎参数→插件/插件清单→设置 | 搜索设置、字段行、保存、放弃修改、全部恢复默认、插件没有在运行、暂不支持在这里设置、在网页版设置、重试 | 否 | 仅内置/官方插件设置照测；第三方插件声明/运行的设置内容排除；不保存/不恢复默认 |
| features/plugins/14 | NativePluginIssuesPage | 原生插件问题页 | 设置→能力→插件→插件详情/原生界面→问题 | 原生界面、置顶停靠条/顶栏按钮/抽屉快捷入口、视图大小、最近视图、最近响应、{count} 项有误、没有问题/问题、启用/停用 | 否 | 宿主原生插件诊断页照测；第三方插件自身页面内容排除 |
| features/plugins/15 | NativeMoreSettingsPage | 更多原生插件设置页 | 插件设置项→更多设置 | 分组列表、开关、行、返回 | 否 | 组件 NativeMoreSettingsPage；只读记录 |
| features/plugins/16 | ChatPluginsSheet | 聊天插件 sheet | 聊天页输入框插件 capsule/「插件」；或 + 面板插件入口 | 进行中、点按取消、来自「{plugin}」、插件列表、关闭 | 否 | 内置插件项照测；来自第三方插件的项排除；不点取消运行中任务 |
| features/plugins/17 | NativePanelPage | 原生插件面板页 | 内置插件面板入口 | 面板标题、面板内容、返回 | 否 | 仅内置/官方插件面板；第三方插件面板排除 |
| features/plugins/18 | VoiceScribeSettingsPage | 语音听写设置页 | 设置→插件/语音相关入口→语音听写设置 | 开关、字段、保存、返回 | 否 | 内置插件页照测；不修改配置 |
| features/plugins/19 | CordisPluginSheet | Cordis 动态插件详情 sheet | 全部功能→插件→Cordis→点某动态插件 | 后台和界面、仅后台、仅界面、状态、所属对话、版本、组成、在网页版打开、停止、移除、收起、详情 | 否 | 动态插件可能为第三方；第三方插件详情内容排除，仅测内置/官方动态插件与宿主详情框架；不停止/不移除 |
| features/plugins/20 | NativeCanvasPage | 原生插件画布页（第三方插件，排除） | 全部功能→插件→原生画布 | 原生画布内容、返回 | 不适用 | **排除（第三方插件页面，不测）**：不建 checklist 行、不采集逐帧 |
| features/plugins/21 | _NativeCanvasSheet | 原生插件画布 sheet（第三方插件，排除） | 第三方插件触发原生画布 sheet（presentation=sheet） | 原生画布内容、关闭 | 不适用 | **排除（第三方插件页面，不测）**：不建 checklist 行、不采集逐帧、不计入统计 |
| features/plugins/22 | _NativePromptSheet | 插件输入弹层（宿主容器） | 第三方插件触发 prompt 效果时弹出 | 插件标题/图标（来源）、1~3 个字段（文本/数字/开关/选择）、必填/长度/范围校验、提交/取消 | 否 | 宿主渲染的插件输入弹层：照测宿主容器（来源/字段/校验/取消），不提交；第三方插件内容排除 |
| features/community/01 | CommunityGroupSheet | 交流群二维码 sheet | 全部功能→社区与分享→社区→交流群→点某群 | 群名称、二维码、群号、复制/复制群号、打开、已复制、关闭 | 否 | 组件 CommunityGroupSheet；只读记录，不复制/不打开 |
| features/artifacts/01 | ArtifactPreviewPage | 产物预览页 | 聊天页文件链接/产物卡；或 产出的文件→点某文件 | 看效果、看源码、更多操作、分享、用其他应用打开、工作区、下载、重试 | 否 | 内置页面照测；下载/用其他应用打开只记录不触发 |
| features/jobs/01 | JobOutputPage | 后台任务输出页 | 后台任务→任务输出；或 全部功能→后台任务→点任务 | 输出、最近 N 行、复制、等待输出…、没有输出、返回 | 否 | 子页；只读查看 |
| features/schedules/01 | ScheduleDetailPage | 自动化任务详情页 | 自动化任务→点某任务 | 任务名称、下次运行、运行记录、立即运行、编辑、删除任务、返回 | 条件 | 「立即运行」会向关联对话发送指令（耗 token）；删除只记录不点 |
| features/schedules/02 | ScheduleEditorPage | 自动化任务编辑页 | 自动化任务→新建任务/编辑 | 重复、对话、工作区、名称、指令、运行时间、时区、模型、保存、创建、Cron 表达式 | 否 | 表单只读查看；不保存 |
| features/schedules/03 | WeekdayPicker | 星期选择器 | 自动化任务编辑→运行时间/重复 | 周一~周日多选、确定、取消 | 否 | 组件 WeekdayPicker |
| features/hive/01 | HivePage | 蜂巢首页 | 全部功能→插件→蜂巢；或 切换主机→蜂巢 | {devices} 台设备 · {agents} 个 Agent · {busy} 个在忙、拉一个群、正在进行、群、动态 | 条件 | 进入房间/拉群会调 Agent（耗 token） |
| features/hive/02 | RoomPage | 蜂巢房间页 | 蜂巢→群→点某群/去看看 | 房间消息、成员、输入框、发送、去看看、停止/返回 | 条件 | 发消息/让 Agent 做事耗 token；不发送消息 |
| features/hive/03 | NewRoomSheet | 拉一个群 sheet | 蜂巢→拉一个群 | 想做成什么、怎么做（分工/认领）、叫上谁、添加成员、由谁开头、在哪个文件夹、主目录、开始、取消 | 条件 | 开始拉群会调 Agent（耗 token）；只记录不开始 |
| features/hive/04 | HiveMemberConfigSheet | 成员配置 sheet | 拉一个群/房间→添加成员/配置成员 | 添加成员、配置 {name}、成员昵称、选择 Agent、模型、工作目录、跟随群目录、使用当前 DSH 对话、保存配置、清除 | 否 | 表单只读查看 |
| features/hive/05 | RoomSideSheet | 房间侧栏 sheet | 蜂巢房间→侧栏/成员 | 成员列表、设置、关闭 | 否 | 组件 RoomSideSheet |
| features/hive/06 | SecondLookSheet | 再看一眼 sheet | 蜂巢房间/动态→再看一眼 | 回顾内容、关闭 | 否 | 组件 SecondLookSheet；只读查看 |
| features/forum/01 | ForumHomePage | 论坛首页 | 全部功能→社区与分享→论坛 | 最新、热门、发帖、搜索、通知、登录论坛、话题列表、刷新 | 条件 | 发帖/回复/点赞需登录并提交内容；不提交 |
| features/forum/02 | ForumTopicPage | 帖子详情页 | 论坛→点某话题 | 回复、点赞、书签、复制链接、在网页版打开、更多、回复列表 | 条件 | 回复/点赞会提交内容；不点提交 |
| features/forum/03 | ForumSearchPage | 论坛搜索页 | 论坛→搜索 | 搜索框、结果列表、空态、取消 | 否 | 只读搜索，可输入关键词查看结果（不提交） |
| features/forum/04 | ForumNotificationsPage | 论坛通知页 | 论坛→通知 | 通知列表、全部已读、登录、空态 | 否 | 全部已读会改账号状态，只记录不点 |
| features/forum/05 | ForumAccountSheet | 登录论坛 sheet | 论坛→登录论坛/未登录操作 | 登录论坛、在浏览器里完成登录、取消、重新打开浏览器 | 否 | 不实际登录/不打开浏览器 |
| features/forum/06 | ForumSettingsSheet | 论坛设置 sheet | 论坛→设置 | 论坛账号、已登录、话题/回复/获赞/访问天数、通知未读、在网页版打开、退出登录、论坛地址、恢复默认、保存 | 否 | 不保存/不退出 |
| features/forum/07 | ForumComposerSheet | 发帖/回复编辑 sheet | 论坛→发帖/回复 | 新话题/回复、标题、分类、内容、图片、附上分享码、发布/发送、取消 | 条件 | 发布/发送会提交内容（可能耗 token）；只记录不提交 |
| features/bots/01 | BotsPage | DS Bot 列表页 | 全部功能→社区与分享→DS Bot | 新建 Bot、新建群聊、主 Bot、{count} 条未读、等你回答/选模型、Bot 列表 | 条件 | 点进对话/让 Bot 回答耗 token；不发送消息 |
| features/bots/02 | BotChatPage | Bot 对话页 | DS Bot→点某 Bot | 给 {name} 发消息…、发送、停止、历史消息、返回 | 是 | 发送消息会调用模型（耗 token）；本方案节点零发送 |
| features/bots/03 | BotDetailsPage | Bot 详情页 | DS Bot→Bot 详情/更多 | 资料、模型、工作目录、用量、刷新、完整记录（BotRecordPage）、设为主 Bot、删除 Bot | 否 | 删除/设为主 Bot 只记录不点 |
| features/bots/04 | BotRecordPage | Bot 完整记录页 | Bot 详情→完整记录 | 记录列表、时间、内容、返回 | 否 | 子页；只读查看 |
| features/bots/05 | NewBotPage | 新建 Bot 页 | DS Bot→新建 Bot | 名称、头像、模型、工作目录、权限、创建、取消 | 否 | 不保存/不创建 |
| features/bots/06 | RoomChatPage | 群聊对话页 | DS Bot→点某群聊 | 给群发消息…、发送、成员、停止、返回 | 是 | 发送消息会调用模型（耗 token）；不发送 |
| features/bots/07 | RoomDetailsPage | 群聊详情页 | 群聊→详情/设置 | 成员、设置、谁先回答、Bot 互叫上限、工作目录、删除群聊 | 否 | 删除群聊只记录不点 |
| features/bots/08 | NewRoomSheet | 新建群聊 sheet | DS Bot→新建群聊 | 群名称、选择 Bot、成员、创建、取消 | 否 | 不创建 |
| features/bots/09 | RoomRelayLimitSheet | Bot 互叫上限 sheet | 群聊详情→Bot 互叫上限 | 上限选项、保存、取消 | 否 | 组件 RoomRelayLimitSheet；不保存 |
| features/bots/10 | WorkingFolderSheet | 工作目录 sheet | Bot/群聊详情→工作目录 | 目录选择、输入路径、保存、取消 | 否 | 组件 WorkingFolderSheet；不保存 |
| features/bots/11 | RoomFullTextSheet | 群聊全文 sheet | 群聊消息→全文/更多 | 全文内容、复制、关闭 | 否 | 组件 RoomFullTextSheet |

## 5. other 分组（其他实际存在的页面/弹层，跨组入口单列；已去除跨组重复条目）

> 范围：本组只列不属于 shell/session/settings/features 四组的其他实际页面/弹层；原重复条目已归并到 canonical 条目（账号→settings/page/41、主题→settings/appearance/01~14、分享链接→settings/page/30、Agent 引擎→settings/remote/08~16、18~24、引擎失败卡→shell/onboarding/13~14、宠物选择器→settings/pets/01、语音通话→session/chat/03、权限引导→shell/onboarding/09~10 + settings/page/28 + settings/systemaccess/01），不再重复计数。第三方插件页面按顶部范围边界排除；官方内嵌 WebView 页面保留并标注「内嵌 WebView（非原生内容）」，只测原生壳层入口/打开关闭动画帧指标。

| 编号 | 名称 | 入口路径 | 控件定位/内容 | 耗token | 备注 |
|---|---|---|---|---|---|
| other/workshop/01 | 创意工坊首页 | 设置→外观→宠物→创意工坊；或 宠物设置→创意工坊 | WorkshopScreen：发现、已安装、我的投稿、投稿、刷新；搜索作品、作者或标签；全部分类（像素宠物/伙伴/主题包）；重置筛选；空态 | 否 | 投稿需登录 GitHub；workshop 模块 |
| other/workshop/02 | 投稿页 WorkshopPublishPage | 创意工坊→投稿 | 用 GitHub 登录、选一个要投稿的、上传、审核结果、重新投稿、预览、提交 | 否 | 不实际登录/不提交投稿 |
| other/workshop/03 | 作品详情 sheet WorkshopItemSheet | 创意工坊→发现→点某作品 | 作品信息、安装、更新、覆盖确认、取消、已安装提示 | 否 | 不安装/不覆盖 |
| other/workshop/04 | 已安装作品详情 sheet WorkshopInstalledSheet | 创意工坊→已安装→点某作品 | 版本、来源、更新、卸载、问题提示、关闭 | 否 | 卸载只记录不点 |
| other/workshop/05 | 投稿详情 sheet WorkshopSubmissionSheet | 创意工坊→我的投稿→点某投稿 | 投稿详情、审核意见、撤回原因、提交时间、最近更新、刷新、撤回 | 否 | 撤回只记录不点 |
| other/workshop/06 | 举报作品 sheet WorkshopReportSheet | 创意工坊→作品→举报 | 举报原因、说明、提交、取消 | 否 | 不提交举报 |
| other/workshop/07 | 主题预览 sheet WorkshopThemePreviewSheet | 创意工坊→主题包→预览 | 主题预览、应用/取消 | 否 | 不应用主题 |
| other/workshop/08 | 工坊身份确认 sheet | 创意工坊→投稿/管理投稿/举报→身份确认 | 让工坊核对你的 GitHub 身份、说明、查看说明、同意并继续、取消 | 否 | 组件 workshop_disclosure；不确认 |
| other/tavern/01 | 酒馆首页 TavernHomePage | ☰→切换模式→酒馆；或 设置→界面→模式→酒馆 | 导入、书架、对话、资源库、我的；搜索角色、作者、标签；从 DeepSeek 接回来、试试示范卡、自己写一个角色；新建群聊；删除对话；导出选中的角色卡；资源库入口（预设/世界书/正则/脚本库/玩法包/默认人设/快速回复/草稿） | 条件 | 角色对话会调用模型（耗 token）；tavern 模块 |
| other/tavern/02 | 酒馆对话页 TavernChatPage | 酒馆首页→继续/去书架挑角色/对话 | 设置、接着写、重新生成、重试、停止朗读/朗读、加书签、从这里分叉、让模型看到/对模型隐藏、只删这一条、删除这条及以后、快速回复、管理快速回复、编辑、对{name}说…、换种方式发、帮我写、掷骰、上一个回答/下一个回答、舞台/整页画布、搜索、后台记录、检视、故事书 | 是 | 发送消息/重新生成/继续会调用模型；本方案节点不发送 |
| other/tavern/03 | 酒馆设置页 TavernSettingsPage | 酒馆首页→我的/设置 | 默认人设、快速回复、模型与连接（DeepSeek API Key/已填/未填/生成/添加渠道）、默认预设（上下文上限/回复上限/温度/单回合费用提醒）、排版（气泡/小说/视觉小说、逐字速度、正文字号、行距、配色、ST 主题）、每条回复下显示用量和费用、用卡自带的样式、小说排版段首空两格、消息里的网页、整页画布（试用）、省电渲染、安全（网页里不运行卡的脚本、网页不联网、让预设自己加载 SPreset）、启动时进入、数据（备份整个酒馆/从备份恢复/用量统计/存储占用） | 否 | 含开关/下拉/滑块；不修改配置 |
| other/tavern/04 | 酒馆角色页 TavernCharacterPage | 酒馆首页→书架→角色 | 继续上次、对话、设定、配置、开场白、开始、用这个开场白开始新对话、导出聊天记录、删除对话、世界书、玩法包、显示方式（文字/消息网页/整页画布/跟随酒馆设置）、用 AI 改这张卡、导入体检、作者说明、导出角色卡（PNG）、导出为 JSON、导出（带玩法包）、导入聊天记录、删除角色 | 条件 | 「用 AI 改这张卡」/开始对话耗 token；删除/导出只记录不点 |
| other/tavern/05 | 编辑角色页 TavernCharacterEditPage | 酒馆角色页→设定→编辑；或 我的→编辑角色 | 基本（名字/昵称/标签/作者/版本）、设定（描述/性格/场景/开场白 N/删除/加一条开场白）、更多字段、保存 | 否 | 表单只读查看；不保存 |
| other/tavern/06 | 世界书列表 TavernLorebooksPage | 酒馆首页→资源库→世界书 | 世界书、导入世界书、还没有独立世界书、{count} 条、全局、看条目、改、删除世界书 | 否 | 导入/删除只记录不点 |
| other/tavern/07 | 世界书详情 TavernLorebookPage / TavernLorebookEntryPage | 世界书列表→点某世界书/条目 | 世界书、测一下、加一条、常驻、关键词：{keys}、角色设定前/后、作者注前/后、按深度、示例前/后、出口、条目编辑、删除条目 | 否 | 只读查看；不保存/不删除 |
| other/tavern/08 | 测一下世界书 TavernLorebookTestPage | 世界书详情→测一下 | 测一下世界书、说一句话、比如…、测一下、这句话不会带出任何条目、会带进提示词的（{count}）、常驻、关键词、粘性 | 否 | 不调用模型（本地试跑） |
| other/tavern/09 | 角色卡内嵌世界书 TavernLibraryBookPage | 角色页/世界书→卡内世界书 | 世界书、加一条、这张卡还没有世界书、{count} 条、改动写回这本书、保存 | 否 | 组件 TavernLibraryBookPage；只读查看 |
| other/tavern/10 | 预设列表 TavernPresetsPage | 酒馆首页→资源库→预设 | SillyTavern 默认预设、这段对话用的预设、跟随默认、新对话用的预设、导入预设、预设列表 | 否 | 导入只记录不点 |
| other/tavern/11 | 预设详情 TavernPresetPage | 预设列表→点某预设 | 预填充、参数（上下文上限/回复上限/温度/思考）、提示词（按发送顺序）、_PromptSheet、_PresetOrderSheet、保存 | 否 | 只读查看；不保存 |
| other/tavern/12 | 正则列表 TavernRegexPage | 酒馆首页→资源库→正则 | 正则、导入正则、还没有全局正则、{count} 条、未命名、这里运行不了/已跳过、开/关、停用/启用、编辑、删除正则 | 否 | 开关测后恢复；删除只记录不点 |
| other/tavern/13 | 编辑正则 TavernRegexEditPage | 正则列表→编辑/新建 | 作用域（你的话/回复/斜杠命令/世界书/思考）、名字、查找、写法 /规则/标志、替换为、$1/{{match}}、先试一下、保存 | 否 | 不保存 |
| other/tavern/14 | 试一下正则 TavernRegexTestPage | 编辑正则→试一下；或 正则列表→试一下 | 查找、替换为、一段文字、没有匹配，原样不变、替换后（{count} 处） | 否 | 本地试跑，不调用模型 |
| other/tavern/15 | 脚本库 TavernScriptsPage | 酒馆首页→资源库→脚本库 | 脚本库、导出全部、导入脚本、还没有全局脚本、{count} 个、开/关、停用/启用、调整顺序、导出、打开文件夹、删除 | 否 | 删除只记录不点 |
| other/tavern/16 | 玩法包列表 TavernPacksPage | 酒馆首页→资源库→玩法包 | 玩法包、导入玩法包、全局启用、还没有玩法包、已导入、版本、装上后要在全局、角色或对话里加上才生效 | 否 | 导入只记录不点 |
| other/tavern/17 | 玩法包详情 TavernPackPage | 玩法包列表→点某玩法包 | 版本、已撤下、加到全局、角色、完整角色卡、导入为新角色、撤下这个版本、导出 | 否 | 撤下/导入只记录不点 |
| other/tavern/18 | 玩法包预览 TavernPackPreviewPage | 玩法包详情→预览 | 玩法包内容预览、关闭 | 否 | 只读查看 |
| other/tavern/19 | 玩法包绑定 TavernPackBindingsPage | 玩法包详情/角色页→绑定 | 全局/角色/对话绑定列表、添加/移除、保存 | 否 | 不保存 |
| other/tavern/20 | 默认人设列表 TavernPersonasPage | 酒馆首页→资源库→默认人设 | 默认人设、添加人设、名字、未设置、编辑、删除 | 否 | 不保存/不删除 |
| other/tavern/21 | 编辑人设 TavernPersonaEditPage | 默认人设列表→添加/编辑 | 名字、设定内容、保存、取消 | 否 | 不保存 |
| other/tavern/22 | 快速回复 TavernQuickRepliesPage | 酒馆首页→资源库→快速回复 | 快速回复、还没有快速回复、显示在输入框上方：单击直接发送，长按先填入输入框修改、加一条、编辑、删除、保存 | 条件 | 单击发送会触发对话（耗 token）；只记录不点 |
| other/tavern/23 | 草稿列表 TavernDraftsPage | 酒馆首页→我的→草稿 | 角色卡/世界书/正则/预设/草稿、从文件起稿、新草稿、还没有草稿、导入文件 | 否 | 不新建/不导入 |
| other/tavern/24 | 草稿详情 TavernDraftPage | 草稿列表→点某草稿 | 改动对比、应用到、另存为新的、刷新、继续起草、历史版本、试用、放弃 | 条件 | 继续起草/应用到会调用模型或改卡（耗 token）；只读记录 |
| other/tavern/25 | 草稿历史版本 TavernDraftHistoryPage | 草稿详情→历史版本 | 历史版本、回到第 {n} 版、回退会另存为新的一版、取消、回到这一版 | 否 | 不回到旧版 |
| other/tavern/26 | 草稿试用 TavernDraftTrialPage | 草稿详情→试用 | 试用输入、发送、结果、返回 | 条件 | 试用会调用模型（耗 token）；不发送 |
| other/tavern/27 | 后台记录 TavernRunsPage | 酒馆对话页→后台记录 | 你改的/模型改的/卡的规则/回合中断/导演/卡事件/剧情/秘密、记录列表、空态、详情 | 否 | 只读查看 |
| other/tavern/28 | 用量统计 TavernUsagePage | 酒馆设置页→数据→用量统计；或 我的→用量统计 | 用量统计、提示词、缓存命中、回复、费用估算、条数、空态 | 否 | 只读查看 |
| other/tavern/29 | 在对话里搜索 TavernSearchPage | 酒馆对话页→搜索 | 在对话里搜索、输入框、一句话/一个词、没有找到、找到 N 条、到对话里这一条、复制 | 否 | 本地搜索，不调用模型 |
| other/tavern/30 | 书签 TavernBookmarksPage | 酒馆对话页→加书签/书签 | 书签、还没有书签、长按一条消息，选加书签、去掉书签、跳转到消息 | 否 | 去掉书签会改本地状态，只记录不点 |
| other/tavern/31 | 分支 TavernBranchesPage | 酒馆对话页→从这里分叉/分支 | 切到这条分支、改名、删掉这条分支、删除确认、撤销、分支列表 | 否 | 删除分支只记录不点 |
| other/tavern/32 | 渠道列表 TavernChannelsPage | 酒馆设置页→模型与连接→添加渠道/渠道 | 渠道、DeepSeek 官方、用 App 里填的 DeepSeek Key、添加渠道、OpenAI 兼容服务说明、编辑、删除 | 否 | 只读查看；不删除 |
| other/tavern/33 | 编辑渠道 TavernChannelEditPage | 渠道列表→添加渠道/编辑 | 名称、地址、API Key、模型、保存、取消 | 否 | 不输入 Key/不保存 |
| other/tavern/34 | 群聊设置 TavernGroupPage | 酒馆首页→新建群聊/群聊设置 | 群聊名字、成员、话多程度、排序、删除群聊、保存 | 否 | 只读查看；不保存/不删除 |
| other/tavern/35 | 新建群聊 TavernGroupNewPage | 酒馆首页→新建群聊 | 谁在里面、自然/按顺序/随机/手动/导演、成员列表、创建群聊、取消 | 否 | 不创建 |
| other/tavern/36 | 编辑消息 TavernMessageEditPage | 酒馆对话页→编辑 | 编辑消息、保存、取消 | 否 | 不保存 |
| other/tavern/37 | 检视页 TavernInspectorPage | 酒馆对话页→检视 | 这一回合发了什么、概况、类型、结果、提示词、tokens、这条没有记录 | 否 | 只读查看 |
| other/tavern/38 | 故事书 TavernStorybookPage | 酒馆对话页→故事书 | 书名、整本、目录、第 {n} 章、电子书（EPUB）、纯文本（TXT）、长图、导出、已存到相册 | 否 | 导出只记录不点 |
| other/tavern/39 | 掷骰 sheet TavernDiceSheet | 酒馆对话页→掷骰 | 骰子类型、结果、关闭 | 否 | 组件 TavernDiceSheet；只读记录 |
| other/tavern/40 | 草稿提示词页 TavernDraftPromptPage | 草稿→继续起草 | 提示词输入、发送、取消 | 条件 | 发送会调用模型（耗 token）；不发送 |
| other/tavern/41 | 玩法包导出动作（TavernPackPage「导出」） | 酒馆→玩法包详情→导出 | 导出按钮（tavern_pack_page.dart:47 _export）：直接调用 exportInstalledGameplayPack 生成 .dshpack 并经系统分享/保存，无独立导出页（源码不存在 TavernPackExportPage 类） | 否 | 不导出/不分享 |
| other/tavern/42 | 带玩法包导出页 TavernPackCardExportPage | 酒馆→角色→更多→导出（带玩法包） | 标题、预览组合（角色卡+世界书+预设+正则等勾选）、导出、预览结果/预览组合、阻断提示、返回 | 否 | 两步导出（先预览再导出）；不导出/不分享 |
| other/tavern/43 | 草稿导出玩法包页 TavernPackDraftExportPage | 酒馆→草稿→草稿详情→导出为玩法包 | 玩法包 ID、版本、schema roots、世界书勾选、预览组合、导出、安装、返回 | 否 | 从草稿生成新 .dshpack；不导出/不安装 |
| other/tavern/44 | 导入体检页 TavernImportReportPage | 酒馆角色页「导入体检」；或 世界书/预设/正则导入后 | 标题「导入体检 · {name}」、结论（可用/部分可用/仅保留）、检查于 {time}/建议显示方式、资料改过了重新检查、里面有（世界书/世界书条目/启用的条目/关闭的条目/正则脚本/不兼容的正则/脚本/酒馆助手脚本/HTML 片段/资源/内嵌文件/提示词/宏）、没执行或要留意的/没有要留意的、检查一下、返回 | 否 | 只读报告页；不修改资料 |
| other/companion/01 | 伙伴小屋 CompanionPage | ☰→鲸鱼娘；或 切换主机→伙伴小屋；或 模式 sheet→伙伴小屋 | 动作和表情、试一下、菜单（适配这个模型/换回原来的样子/名字）、互动（抱抱/戳/摇/摸头/尾巴/喂食/接泡泡/靠一会儿）、状态（在吃点心/在玩泡泡/在软垫上歇着/在发呆/睡着了/在小屋里等你）、提醒 | 条件 | 与伙伴互动/对话会调用模型（耗 token）；不发送 |
| other/companion/02 | 她的设定 CompanionPersonaPage | 伙伴小屋→菜单→她的设定 | 她的设定、名字、她怎么叫你、人设、恢复默认、保存 | 否 | 不保存/不恢复默认 |
| other/companion/03 | 她的记忆 CompanionMemoryPage | 伙伴小屋→菜单→记忆 | 日记、她对你的印象、人物档案、她记得的事、添加、全部、从通知看到的、忘掉、全部清掉、保存 | 否 | 忘掉/全部清掉只记录不点 |
| other/companion/04 | 她会留意你的通知 CompanionNoticesPage | 伙伴小屋→菜单→通知 | 她会留意你的通知、今天收到 N 条、她说了 N 次、去授权、她看哪些 App、不看/看一眼/会记住、原文不存说明 | 否 | 去授权会跳系统设置；只记录不点 |
| other/companion/05 | 她的事 CompanionTasksPage | 伙伴小屋→菜单→任务/提醒 | 提醒、查资料、写表、地图打开、取消、地址保留、删除/完成 | 条件 | 让伙伴执行任务会调用模型（耗 token）；只读记录 |
| other/companion/06 | 她的声音 CompanionVoicePage | 伙伴小屋→菜单→声音；或 设置→通用→语音→朗读声音 | 朗读的声音、她的声音、声音来源、音色、预置音色、克隆声音、录音、接口、试听、显示/隐藏 | 条件 | 试听/朗读会调用 TTS 服务（可能计费）；只记录不试听 |
| other/companion/07 | 门廊 PorchPage | 伙伴小屋→门廊 | 门廊、信箱、邻居、结契新邻居、串门节奏、深潜隐身、手账本、串门 | 条件 | 串门/结契会调用模型（耗 token）；只读记录 |
| other/companion/08 | 适配这个模型 sheet CompanionAdaptSheet | 伙伴小屋→菜单→适配这个模型 | 说明、开始适配、取消 | 条件 | 适配会调用模型（耗 token）；不开始 |
| other/companion/09 | 换回原来的样子 sheet CompanionAppearanceSheet | 伙伴小屋→菜单→换回原来的样子 | 外观选项、恢复、取消 | 否 | 不恢复 |
| other/companion/10 | 蜂巢伙伴 sheet CompanionHiveSheet | 伙伴小屋→菜单/蜂巢 | 伙伴蜂巢入口、连接状态、关闭 | 否 | 只读查看 |
| other/companion/11 | 绑定会话 sheet CompanionSessionBindSheet | 伙伴小屋→菜单→绑定会话 | 选择会话、解除绑定、取消 | 否 | 不修改绑定 |
| other/companion/12 | 她的心思 sheet CompanionMindSheet | 伙伴小屋→菜单→她的心思 | 内容列表、关闭 | 否 | 只读查看 |
| other/companion/13 | 记忆模型选择对话框 CompanionMemoryModelDialog | 伙伴小屋→记忆→模型 | 模型列表、选择、取消 | 否 | 不修改模型 |
| other/companion/14 | 默认找谁帮忙 sheet CompanionHelpersSheet | 伙伴小屋→菜单/蜂巢→默认找谁帮忙 | 标题、说明、登录好的都找、Agent 列表、这台设备上没有、连上有 Agent 的设备就能在这里选、关闭 | 否 | 组件 CompanionHelpersSheet；不修改选择 |
| other/companion/15 | 改个叫法对话框 CompanionLabelDialog | 伙伴小屋→菜单→动作和表情→点某动作→改个叫法 | 标题「改个叫法」、输入框（hint 原动作名）、取消、保存 | 否 | 组件 CompanionLabelDialog；不保存 |
| other/companion/16 | 别的模型 sheet CompanionOtherMindSheet | 伙伴小屋→菜单→她的模型→别的模型 | 标题、服务格式（OpenAI 兼容/Anthropic）、地址、API Key、模型、读取图片、获取模型列表、试一下、保存、取消 | 条件 | 获取模型/试一下会请求外部服务（可能耗 token/计费）；不保存/不试 |
| other/update/01 | 更新弹层 UpdateSheet | 设置→关于→检查更新；或 聊天页「检查更新」 | 已是最新版本/暂时检查不了更新/下载中/下载中断/校验失败/安装/导出安装包/安装路线（Shizuku/ADB） | 否 | update 模块；不安装/不导出 |
| other/share/01 | 分享面板 SharePanel | AI 回复长按→分享；或 消息操作→分享 | 这条回复/选中消息/整段对话、思考过程/工具调用/图片/链接/文件/文字、调整、预览、下一步、取消 | 否 | 分享面板；不实际分享 |
| other/share/02 | 生成分享链接页 ShareLinkPage | 分享面板→链接→生成链接 | 端到端加密说明、生成链接、复制链接、二维码、停止分享、撤销、已复制 | 否 | 不生成/不停止链接 |
| other/share/03 | 生成分享文件页 ShareFilePage | 分享面板→文件→生成 | 文件格式/范围、生成、保存、分享、超过 {value} MB 提示 | 否 | 不生成/不保存 |
| other/share/04 | 分享图片预览页 ShareImagePage | 分享面板→图片/分享图片 | 分享图片预览、提问、模型与过程、图片、保存图片、分享、没能保存 | 否 | 不保存/不分享 |
| other/share/05 | 分享码二维码页 ShareQrPage | 分享面板/分享配置→二维码/生成链接/以文件分享 | 分享码二维码、复制链接、二维码、图片、分享、已保存、存为文件、生成链接、GitHub 令牌、用 Gist 生成链接、分享码二维码、DSH Go 插件/配置 | 否 | 不生成链接/不保存/不填令牌 |
| other/share/06 | 导入分享 sheet ShareImportSheet | 分享链接/文件→在 DSH Go 打开/导入 | 分享链接/文件、安装插件/导入配置、导入到/安装到、来源、版本、校验、大小、校验通过/不一致/无法校验、新增/修改/安装/更新/启用/无需改动/不可用、导入/取消 | 否 | 不导入/不安装 |
| other/share/07 | 分享消息选择器 MessagePicker | 分享面板→选择消息 | 消息多选、全选、取消、下一步 | 否 | 组件 MessagePicker |
| other/share_code/01 | 分享配置 ProfileShareSheet | 全部功能→社区与分享→分享配置；或 设置→隐私与分享→分享配置 | 设置/插件/创意工坊作品/技能/个人偏好多选、下一步、生成二维码/以文件分享、我的桌搭、合集名称、分享桌搭、_WorkshopSetupShareSheet | 否 | 不生成分享码/不分享 |
| other/share_code/02 | 分享插件 PluginShareSheet | 插件详情→分享插件 | 分享插件：来源/版本、复制/已复制、取消 | 否 | 不分享 |
| other/share_code/03 | 分享内容 sheet ShareContentSheet | 分享配置/插件分享→复制/分享 | 复制/已复制、关闭 | 否 | 组件 ShareContentSheet |
| other/share_code/04 | 分享桌搭设置 sheet _WorkshopSetupShareSheet | 分享配置→我的桌搭→分享桌搭 | 合集名称、作品多选、下一步、取消 | 否 | 组件 _WorkshopSetupShareSheet |
| other/whale_island/01 | 鲸屿舞台 sheet WhaleIslandStageSheet | 设置→关于（敲十下/藏品）；或 Star 提示 | 连接 GitHub 核验 Star、点好啦，再验一次、立即核验、同步鲸屿编号、全览/小鲸鱼/铭牌/深夜/落日/清晨 | 否 | 需 GitHub 登录核验 Star；不核验/不提交 |
| other/whale_island/02 | 鲸屿海报 sheet WhaleIslandPosterSheet | 鲸屿舞台→海报/卡片 | 卡片配色、保存到相册、分享卡片、关闭 | 否 | 不保存/不分享 |
| other/star/01 | Star 提示弹窗 StarPromptDialog | 设置→关于→给 DSH Go 点个 star；或时间/里程碑触发 | 去 GitHub 点 Star、已经点过啦、下次再说 | 否 | star 模块；不点去 GitHub |
| other/root/01 | Root 权限 sheet RootSettingsSheet | 插件/引擎 Root 入口（主机有 Root 插件时） | Root 授权/已授权/未授权、确认方式（每次都确认/只确认写入和命令/15 分钟内免确认）、允许插件发起 Root 请求、打开 Root 终端、断开全部 Root 进程、解锁来源 | 否 | 高风险，测量只记录不修改 |
| other/replay/01 | 回放页 ReplayPage | 分享链接/对话文件→在 DSH Go 里回放 | ReplayPage：全文/播放/暂停/重新播放/倍速/接着聊；ReplayList/ReplayTimeline | 条件 | 「接着聊」会新开会话并发送（耗 token）；不点 |
| other/launch/01 | 启动画面编辑页 LaunchEditorPage | 设置→外观→主题→启动画面→编辑 | 拖动、双指缩放、完成、复原、无法读取这个文件 | 否 | launch 模块；不保存 |
| other/launch/02 | 启动画面预览页 LaunchPreviewPage | 设置→外观→主题→启动画面→预览 | 启动画面预览、CustomLaunchView、关闭 | 否 | launch 模块；只读查看 |
| other/risk/01 | 风险提示 sheet RiskNoticeSheet | 触发高风险操作时（如权限页 danger-full-access、审批卡允许、手机操控确认、Root 授权、更新安装路线 Root 等） | 标题、正文、不再提示（非 high 级）、确认按钮（notice.action）、不确定？问 AI（可问时）、关闭 | 条件 | 高风险提示弹层（ui/common/risk_notice.dart）；不实际确认 |

## 6. 统计与口径备注

- 全量数据行：448 行（不含表头/分隔行）= shell 68 / session 78 / settings 131 / features 83 / other 88；全部为三段稳定编号、无重复 ID、无跨组重复条目（原 §5 的 8 条重复已归并到 canonical 条目）。表头/分隔行不计入数据行。
- 第三方插件范围：features/plugin-panel/01、features/plugin-canvas/01、features/plugins/20、features/plugins/21 明确标注「排除（第三方插件页面，不测）」；其余混合页面（插件管理/插件清单/PluginConfigPage/ChatPluginsSheet/CordisPluginSheet/session/detail/09 插件 tab/shell/quickpanel/01/features/plugins/22）仅测内置/官方部分，第三方内容排除。
- 官方内嵌 WebView（非原生内容）：features/catalog/24 web、settings/remote/17 RemoteWebPage、shell/mode/02 切换到网页界面、settings/page/31 本机引擎「网页版」按钮、session/chat/57 DshAppPage 小应用全屏均保留在清单并标注「内嵌 WebView（非原生内容）」；只测原生壳层入口/打开关闭动画帧指标，不测网页内部渲染（与 protocol 顶部范围边界一致）。
- 逐帧数据：清单全部页面与按钮行按顶部「逐帧数据（强制）」及 protocol §8 采集；**可达但无动画/禁用/无响应条目须在采集窗口内采集 trace 并记 frames=0+依据（截图/layout/源码原文）；平台不可达条目（Android 专有页面在鸿蒙不显示/入口不存在等）不采集 trace，记 frames=0+依据，不得只写「未测」**；已排除的第三方插件条目不采集、不建 checklist 行、不计入统计。
- feature_catalog.dart 的 29 个 id：agent-team、artifacts、community、cordis、cot-translation、ds-bot、export、files、forum、hive、jobs、models、permission、phone、plan-goal、plugins、reference、remote、schedules、search、session-detail、share-profile、skills、subagents、system-actions、terminal、voice-input、web、workspaces（已在本清单 §4 逐条覆盖）。
- SettingsPageId 41 条：hub、models、agentChannels、permission、personalization、replyPrefs、agentPresets、phone、systemActions、linuxEnvironment、phoneAppRules、phoneAlwaysAllow、phoneAndroidShell、phoneDnd、phoneSkills、phoneUnlocks、webSearch、media、plugins、appearance、pets、interface、notifications、voice、voiceReading、performance、background、systemAccess、privacy、sharedLinks、engine、remote、engineParams、subagent、agentLoop、shell、pluginInventory、allFeatures、diagnostics、about、account（§3 编号 01~41 逐条覆盖）。
- 入口路径中「设置→AI/能力/外观/通用/主机/帮助与关于」为 SettingsScreen 的分组标题（l10n：hubGroupAi/hubGroupCapabilities/hubSettingsAppearance/hubGroupGeneral/hubGroupHosts/hubGroupHelp）；「全部功能→当前对话/自动化/插件/社区与分享/工具/设置」为 AllFeaturesPage 分组。
- 耗 token 项在测量节点必须先把模型切到 magpie →「V4.1 Flash 1017 · 商汤小浣熊」+ 思考深度「极少」（见 protocol.md §5 实测路径），否则只记录入口不触发。
- 归属说明：设置页中的 phone 系列仅 Android 显示、systemActions/linuxEnvironment 仅鸿蒙显示；本设备为鸿蒙，测量时 phone 页面不可达按「不可用」记录。

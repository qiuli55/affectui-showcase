import type { ComponentType } from "react";
import type { DemoPair } from "./demos/types";
import * as agents from "./demos/agents";
import * as inputs from "./demos/inputs";
import * as nav from "./demos/navigation";
import * as feedback from "./demos/feedback";
import * as display from "./demos/display";
import * as blocks from "./demos/blocks";
import * as illustrations from "./demos/illustrations";
import * as motion from "./demos/motion";

export type Category = "agent" | "input" | "button" | "feedback" | "menu" | "data" | "block" | "illustration" | "motion";

export const CATS: { id: Category; label: string }[] = [
  { id: "agent", label: "Agent" },
  { id: "input", label: "输入" },
  { id: "button", label: "按钮" },
  { id: "feedback", label: "反馈" },
  { id: "menu", label: "菜单" },
  { id: "data", label: "数据" },
  { id: "block", label: "区块" },
  { id: "illustration", label: "插画" },
  { id: "motion", label: "动效" },
];

export type Item = {
  slug: string;
  zh: string;
  en: string;
  cat: Category;
  desc: string;
  tags?: string[];
};

export const demos: Record<string, DemoPair> = {
  ...agents,
  ...inputs,
  ...nav,
  ...feedback,
  ...display,
  ...blocks,
  ...illustrations,
  ...motion,
};

const d = (slug: string, demo: DemoPair, zh: string, en: string, cat: Category, desc: string, tags?: string[]): Item => {
  demos[slug] = demo;
  return { slug, zh, en, cat, desc, tags };
};

export const ITEMS: Item[] = [
  /* ---- Agent ---- */
  d("decision-inbox", agents.decisionInbox, "决策收件箱", "Decision Inbox", "agent", "待你决定的事项，每条附带两个快捷答案。", ["审批", "inbox"]),
  d("tool-call-card", agents.toolCallCard, "工具调用卡片", "Tool Call Card", "agent", "一行展示一次工具调用，可展开查看参数和结果。", ["tool", "trace"]),
  d("thinking-loader", agents.thinkingLoader, "思考加载器", "Thinking Loader", "agent", "AI 回复前的小药丸，轮播显示思考阶段。", ["chat", "loading"]),
  d("email-draft", agents.emailDraft, "邮件草稿", "Email Draft", "agent", "Agent 写好的邮件，审阅后一键发送。", ["mail", "review"]),
  d("smart-recommendation", agents.smartRecommendation, "智能推荐", "Smart Recommendation", "agent", "带置信信号的推荐卡片，可切换方案并撤销。", ["suggest"]),
  d("comment-thread", agents.commentThread, "评论串", "Comment Thread", "agent", "一条评论和它的回复，可以 @ 助理让它作答。", ["chat"]),
  d("message-actions", agents.messageActions, "消息操作栏", "Message Actions", "agent", "AI 消息下方的复制、重新生成、版本切换和反馈。", ["chat"]),

  /* ---- 输入 ---- */
  d("text-field", inputs.textField, "文本字段", "Text Field", "input", "每个表单都用的那个输入框：前缀、计数、可清除、可复制。", ["form"]),
  d("text-area", inputs.textArea, "多行文本", "Text Area", "input", "文本字段的多行版本，自动增高并显示字数。", ["form"]),
  d("select", inputs.select, "下拉选择", "Select", "input", "文本框样式的单选，选项可带描述。", ["form", "dropdown"]),
  d("checkbox", inputs.checkbox, "复选框", "Checkbox", "input", "带标签、第二行和半选状态的真实复选框。", ["form"]),
  d("switch", inputs.switchDemo, "开关", "Switch", "input", "立即生效的开关，可带描述文字。", ["toggle"]),
  d("date-picker", inputs.datePicker, "日期选择", "Date Picker", "input", "按文本框的样式选一天，可禁用周末。", ["calendar", "form"]),
  d("time-picker", inputs.timePicker, "时间选择", "Time Picker", "input", "输入或选择一天中的某个时间。", ["form"]),
  d("number-input", inputs.numberInput, "数字输入", "Number Input", "input", "带单位、前缀和步进的单个数字。", ["form"]),
  d("otp-input", inputs.otpInput, "验证码输入", "OTP Input", "input", "做对了的验证码输入框，带校验状态和重发倒计时。", ["code", "form"]),
  d("tag-input", inputs.tagInput, "标签输入", "Tag Input", "input", "一个字段里输入多个值，显示为标签。", ["chips", "form"]),
  d("color-picker", inputs.colorPicker, "颜色选择器", "Color Picker", "input", "一个色块按钮，点开是带预设的颜色卡片。", ["form"]),
  d("filter-menu", inputs.filterMenu, "筛选菜单", "Filter Menu", "input", "分组筛选，选中的条件变成可移除的标签。", ["filter"]),
  d("rating", inputs.rating, "评分", "Rating", "input", "给 AI 回答打星，或点赞点踩。", ["feedback"]),
  d("form-field", inputs.formField, "表单字段", "Form Field", "input", "任何控件的外框：标签、提示、错误和计数。", ["form", "layout"]),

  /* ---- 按钮 ---- */
  d("button", display.button, "按钮", "Button", "button", "主要、次要、幽灵和危险按钮，带图标、尺寸和加载态。", ["action"]),
  d("icon-button", display.iconButton, "图标按钮", "Icon Button", "button", "只有图标的方形按钮，可显示按下状态。", ["action"]),
  d("toggle-group", display.toggleGroup, "切换组", "Toggle Group", "button", "一排可以多选的切换按钮。", ["filter"]),
  d("reaction-bar", display.reactionBar, "反应栏", "Reaction Bar", "button", "点赞、评论、转发、分享合成一条药丸。", ["social"]),

  /* ---- 反馈 ---- */
  d("dialog", feedback.dialog, "对话框", "Dialog", "feedback", "带遮罩的模态窗口，内置标题、描述和底部按钮。", ["modal"]),
  d("empty-state", feedback.emptyState, "空状态", "Empty State", "feedback", "列表、表格或面板还没有内容时显示。", ["placeholder"]),
  d("notification-stack", feedback.notificationStack, "通知堆叠", "Notification Stack", "feedback", "层层叠在后面的通知卡片，可逐条关闭。", ["toast"]),
  d("progress-tracker", feedback.progressTracker, "进度追踪", "Progress Tracker", "feedback", "带动画进度条的新手引导清单。", ["onboarding"]),
  d("skeleton", feedback.skeleton, "骨架屏", "Skeleton", "feedback", "和真实内容同尺寸的灰色占位。", ["loading"]),
  d("spinner", feedback.spinner, "加载圈", "Spinner", "feedback", "正在运行的小弧线。", ["loading"]),
  d("tooltip", feedback.tooltip, "提示", "Tooltip", "feedback", "单个控件的小标签，可带快捷键。", ["hover"]),

  /* ---- 菜单与浮层 ---- */
  d("dropdown-menu", nav.dropdownMenu, "下拉菜单", "Dropdown Menu", "menu", "任何触发器背后的操作与选项，支持子菜单。", ["menu"]),
  d("context-menu", nav.contextMenu, "右键菜单", "Context Menu", "menu", "长按或右键时，在指针处弹出的菜单。", ["menu"]),
  d("popover", nav.popover, "气泡卡片", "Popover", "menu", "附着在触发器上的小浮层，可放表单。", ["floating"]),
  d("profile-menu", nav.profileMenu, "个人菜单", "Profile Menu", "menu", "带账号信息、菜单操作和设置进度的头像菜单。", ["account"]),
  d("segmented-control", nav.segmentedControl, "分段控制", "Segmented Control", "menu", "在 2 到 6 个选项之间切换，可当标签页。", ["tabs"]),
  d("breadcrumb", nav.breadcrumb, "面包屑", "Breadcrumb", "menu", "页面所在位置与返回上一级的路径。", ["navigation"]),
  d("pagination", nav.pagination, "分页", "Pagination", "menu", "长列表的分页，可切换每页条数。", ["navigation"]),

  /* ---- 数据展示 ---- */
  d("card", display.card, "卡片", "Card", "data", "每个界面都由它搭起来：头部、内容和底部。", ["layout"]),
  d("avatar", display.avatar, "头像", "Avatar", "data", "人物图片或姓名首字，配自己的柔和底色。", ["user"]),
  d("badge", display.badge, "徽章", "Badge", "data", "带颜色的小状态标签，可闪烁、可带圆点。", ["status"]),
  d("change-summary", display.changeSummary, "变更摘要", "Change Summary", "data", "和上次相比，哪些数字发生了什么变化。", ["analytics"]),
  d("tree-view", display.treeView, "树形视图", "Tree View", "data", "文件夹、文件或任何层级的嵌套列表。", ["files"]),
  d("code-block", display.codeBlock, "代码块", "Code Block", "data", "可阅读、可复制的代码，带行号和高亮行。", ["code"]),
  d("scroll-area", display.scrollArea, "滚动区域", "Scroll Area", "data", "用浏览器原生方式滚动的盒子，带淡出边缘。", ["scroll"]),
  d("resizable", display.resizable, "可调面板", "Resizable", "data", "并排或堆叠的面板，中间有可拖动的分隔线。", ["layout"]),
  d("separator", display.separator, "分隔线", "Separator", "data", "分组之间的细线，可横可竖。", ["layout"]),
  d("hover-card", display.hoverCard, "悬停卡片", "Hover Card", "data", "链接或名字所指内容的预览。", ["preview"]),
  d("kbd", display.kbd, "键盘按键", "Kbd", "data", "快捷键的小键帽。", ["shortcut"]),
  d("tips-panel", display.tipsPanel, "提示面板", "Tips Panel", "data", "每条一个操作的简短提示网格。", ["onboarding"]),

  /* ---- 区块 ---- */
  d("logo-marquee", blocks.logoMarquee, "Logo 跑马灯", "Logo Marquee", "block", "落地页上永不停歇的「信任我们」横条。", ["social proof"]),
  d("testimonial-wall", blocks.testimonialWall, "评价墙", "Testimonial Wall", "block", "落地页上缓缓滚动的用户评价墙。", ["social proof"]),

  /* ---- 插画 ---- */
  d("agent-team", illustrations.agentTeam, "代理团队", "Agent Team", "illustration", "一段提示词自己打出来，然后分叉成三个 Agent。", ["agent"]),
  d("cover-flow", illustrations.coverFlow, "封面流", "Cover Flow", "illustration", "在 3D 中浏览封面。", ["media"]),
  d("empty-calendar", illustrations.emptyCalendar, "空日历", "Empty Calendar", "illustration", "一叠标记为空的日历卡片，悬停时扇开。", ["empty"]),
  d("enrichment-orbit", illustrations.enrichmentOrbit, "数据环绕", "Enrichment Orbit", "illustration", "Grok 磁贴在两个环里，彗星和数据节点绕着转。", ["data"]),
  d("frost-cloud", illustrations.frostCloud, "霜云", "Frost Cloud", "illustration", "一朵挖了眼睛的磨砂白云，飘在蓝色或橙红天空里。", ["assistant"]),
  d("ghosted-chat", illustrations.ghostedChat, "已读不回", "Ghosted Chat", "illustration", "被标为已读却没回复的消息，悬停时出现一个踩。", ["chat"]),
  d("glow-cloud", illustrations.glowCloud, "发光云", "Glow Cloud", "illustration", "一朵带眼睛的发光云，红橙或蓝色。", ["assistant"]),
  d("integration-beam", illustrations.integrationBeam, "集成光束", "Integration Beam", "illustration", "你的产品处在它连接的工具之间。", ["integration"]),
  d("integration-grid", illustrations.integrationGrid, "集成网格", "Integration Grid", "illustration", "蜂巢般的集成 Logo 墙，中间是明亮的产品磁贴。", ["integration"]),
  d("layer-stack", illustrations.layerStack, "图层堆叠", "Layer Stack", "illustration", "五层的等距堆叠，旁边配一列清单。", ["architecture"]),
  d("lead-sourcing", illustrations.leadSourcing, "线索获取", "Lead Sourcing", "illustration", "ChatGPT 磁贴连向 Gmail 和 Grok，连接线上有光在跑。", ["sales"]),
  d("logo-cluster", illustrations.logoCluster, "Logo 簇", "Logo Cluster", "illustration", "你的标志在中间的白色圆盘上。", ["brand"]),
  d("model-orbit", illustrations.modelOrbit, "模型轨道", "Model Orbit", "illustration", "各家 AI 模型均匀排布在一条倾斜轨道上。", ["ai"]),
  d("model-wheel", illustrations.modelWheel, "模型转轮", "Model Wheel", "illustration", "AI 模型名称在一个转动的鼓上。", ["ai"]),
  d("region-dach", illustrations.regionDach, "区域地图", "Region DACH", "illustration", "德语区地图，可切换到美、中、印、巴、日。", ["map"]),
  d("side-folder", illustrations.sideFolder, "侧开文件夹", "Side Folder", "illustration", "玻璃质感的蓝色文件夹，悬停时口袋张开、文件滑出。", ["files"]),
  d("tab-overload", illustrations.tabOverload, "标签过载", "Tab Overload", "illustration", "层层叠叠的浏览器窗口，高亮跟着悬停的标签走。", ["browser"]),
  d("team-invite", illustrations.teamInvite, "团队邀请", "Team Invite", "illustration", "连在一起的队友。", ["team"]),

  /* ---- 动效 ---- */
  d("grid-background", motion.gridBackground, "网格背景", "Grid Background", "motion", "细线网格在内容后面缓缓漂移，向边缘淡出。", ["background"]),
  d("number-ticker", motion.numberTicker, "数字滚动", "Number Ticker", "motion", "里程表风格的数字。", ["counter"]),
  d("shimmer-loader", motion.shimmerLoader, "微光加载", "Shimmer Loader", "motion", "共享一道柔光的骨架块，和用于「思考中」的微光文字。", ["loading"]),
  d("text-reveal", motion.textReveal, "文字揭示", "Text Reveal", "motion", "文字一个词一个词、或一个字母一个字母地出现。", ["typography"]),
];

export const hasClassic = (slug: string) => !!demos[slug]?.classic;
export const demoFor = (slug: string, style: "clean" | "classic"): ComponentType | undefined => {
  const pair = demos[slug];
  if (!pair) return undefined;
  if (style === "classic" && pair.classic) return pair.classic;
  return pair.clean;
};

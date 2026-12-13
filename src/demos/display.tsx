import { ComponentType, useState } from "react";
import type { DemoPair } from "./types";
import { fit, row, stack, Glyph } from "./helpers";
import { Folder01Icon, File01Icon, CodeIcon, Search01Icon, PinIcon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Avatar as AVc, AvatarGroup as AGc } from "@affectui/components/avatar-clean";
import { Avatar as AVx, AvatarGroup as AGx } from "@affectui/components/avatar";
import { Badge as BDc } from "@affectui/components/badge-clean";
import { Badge as BDx } from "@affectui/components/badge";
import { ChangeSummary as CSc } from "@affectui/components/change-summary-clean";
import { ChangeSummary as CSx } from "@affectui/components/change-summary";
import { HoverCard as HCc } from "@affectui/components/hover-card-clean";
import { HoverCard as HCx } from "@affectui/components/hover-card";
import { Kbd as KBc } from "@affectui/components/kbd-clean";
import { Kbd as KBx } from "@affectui/components/kbd";
import { CodeBlock as CBCc } from "@affectui/components/code-block-clean";
import { CodeBlock as CBCx } from "@affectui/components/code-block";
import { ResizablePanelGroup as RPGc, ResizablePanel as RPc, ResizableHandle as RHc } from "@affectui/components/resizable-clean";
import { ResizablePanelGroup as RPGx, ResizablePanel as RPx, ResizableHandle as RHx } from "@affectui/components/resizable";
import { ScrollArea as SAc } from "@affectui/components/scroll-area-clean";
import { ScrollArea as SAx } from "@affectui/components/scroll-area";
import { Separator as SEc } from "@affectui/components/separator-clean";
import { Separator as SEx } from "@affectui/components/separator";
import { TreeView as TVc } from "@affectui/components/tree-view-clean";
import { TreeView as TVx } from "@affectui/components/tree-view";
import { Card as CDc, CardHeader as CHc, CardContent as CCc, CardFooter as CFc } from "@affectui/components/card-clean";
import { Card as CDx, CardHeader as CHx, CardContent as CCx, CardFooter as CFx } from "@affectui/components/card";
import { TipsPanel as TPc } from "@affectui/components/tips-panel-clean";
import { TipsPanel as TPx } from "@affectui/components/tips-panel";
import { Button as BTc } from "@affectui/components/button-clean";
import { Button as BTx } from "@affectui/components/button";
import { IconButton as IBc } from "@affectui/components/icon-button-clean";
import { IconButton as IBx } from "@affectui/components/icon-button";
import { ReactionBar as RBc } from "@affectui/components/reaction-bar-clean";
import { ReactionBar as RBx } from "@affectui/components/reaction-bar";
import { ToggleGroup as TGc } from "@affectui/components/toggle-group-clean";
import { ToggleGroup as TGx } from "@affectui/components/toggle-group";

type Any = ComponentType<any>;
const both = (clean: Any, classic: Any, make: (C: Any) => Any): DemoPair => ({ clean: make(clean), classic: make(classic) });

/* ---------- Avatar ---------- */
const makeAvatar = (A: Any, G: Any): Any =>
  function Demo() {
    return (
      <div style={{ display: "flex", gap: 24, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <G size={28} max={4} aria-label="4 位审阅者">
          <A seed="lena" name="Lena Hartmann" status="online" />
          <A seed="jonas" name="Jonas Weber" />
          <A seed="theo" name="Theo Brandt" status="away" />
          <A seed="nora" name="Nora Kim" status="busy" />
          <A kind="agent" seed="triage" name="分诊 Agent" />
        </G>
        <A size={40} shape="square" seed="ops" name="运维机器人" kind="agent" />
      </div>
    );
  };
export const avatar: DemoPair = { clean: makeAvatar(AVc, AGc), classic: makeAvatar(AVx, AGx) };

/* ---------- Badge ---------- */
const makeBadge = (C: Any): Any =>
  function Demo() {
    return (
      <div style={row}>
        <C tone="info" live>运行中</C>
        <C tone="warning" dot>需要你</C>
        <C tone="success">已完成</C>
        <C tone="danger">失败</C>
        <C>排队中</C>
      </div>
    );
  };
export const badge = both(BDc, BDx, makeBadge);

/* ---------- Change Summary ---------- */
const makeChange = (C: Any): Any =>
  function Demo() {
    return (
      <C
        period="本周"
        changes={[
          { label: "活跃用户", change: "上涨 6.1% 至 18.2K", tone: "good" },
          { label: "流失率", change: "从 2.6% 降至 2.1%", tone: "good", direction: "down" },
          { label: "工单数", change: "上涨 14% 至 312", tone: "bad", direction: "up" },
          { label: "平均响应", change: "保持 1.8 分钟", tone: "neutral" },
        ]}
      />
    );
  };
export const changeSummary = both(CSc, CSx, makeChange);

/* ---------- Hover Card ---------- */
const makeHover = (C: Any): Any =>
  function Demo() {
    return (
      <div style={{ display: "flex", gap: 6, alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 14 }}>这次运行由</span>
        <C
          width={260}
          content={
            <div>
              <strong>续费助理</strong>
              <p style={{ margin: "4px 0 8px", fontSize: 13, opacity: 0.75 }}>负责到期合同的续费提醒与报价 · 空闲</p>
              <a href="#agent">打开 Agent</a>
            </div>
          }
        >
          <a href="#agent">续费助理</a>
        </C>
        <span style={{ fontSize: 14 }}>执行</span>
      </div>
    );
  };
export const hoverCard = both(HCc, HCx, makeHover);

/* ---------- Kbd ---------- */
const makeKbd = (C: Any): Any =>
  function Demo() {
    return (
      <span style={{ fontSize: 14 }}>
        搜索运行记录和文件 <C keys={["mod", "K"]} />
      </span>
    );
  };
export const kbd = both(KBc, KBx, makeKbd);

/* ---------- Code Block ---------- */
const code = `import { defineAgent } from "@acme/agents";

export const reviewer = defineAgent({
  name: "Code reviewer",
  model: "claude-opus",
  tools: ["github", "linear"],
  // 任何离开仓库的操作都要先确认
  approval: { required: true, timeout: "2h" },
  maxSteps: 24,
});`;
const makeCode = (C: Any): Any =>
  function Demo() {
    return fit(440, <C language="ts" filename="agents/reviewer.ts" showLineNumbers highlightLines={[7, 8]} code={code} />);
  };
export const codeBlock = both(CBCc, CBCx, makeCode);

/* ---------- Resizable ---------- */
const makeResizable = (G: Any, P: Any, H: Any): Any =>
  function Demo() {
    return (
      <div style={{ height: 260, borderRadius: 12, overflow: "hidden" }}>
        <G direction="vertical">
          <P defaultSize={60} minSize={30} style={{ padding: 14, fontSize: 13, overflow: "auto" }}>
            <strong style={{ display: "block", marginBottom: 6 }}>输出</strong>
            已为 12 个席位生成续费报价，年付可申请 8% 折扣。等待确认后发送给 Jonas。
          </P>
          <H withHandle aria-label="调整日志高度" />
          <P defaultSize={40} minSize={20} style={{ padding: 14, fontSize: 12, overflow: "auto", fontFamily: "ui-monospace, monospace", opacity: 0.8 }}>
            <strong style={{ display: "block", marginBottom: 6, fontFamily: "inherit" }}>日志</strong>
            [09:30:01] 读取 contracts/renewal.pdf ✓<br />
            [09:30:03] 搜索「2026 CRM 定价」✓<br />
            [09:30:05] 生成报价 $8,900 ✓
          </P>
        </G>
      </div>
    );
  };
export const resizable: DemoPair = {
  clean: makeResizable(RPGc, RPc, RHc),
  classic: makeResizable(RPGx, RPx, RHx),
};

/* ---------- Scroll Area ---------- */
const sources = [
  "crmpricing.com — 2026 CRM 定价报告",
  "northwind.io — 合同附件第 3 页",
  "help.figma.com — 席位类型说明",
  "stripe.com — 年付折扣政策",
  "linear.app — 团队席位计费",
  "notion.so — 工作区计费 FAQ",
  "slack.com — 计费方式概览",
  "hubspot.com — 席位与权限",
];
const makeScroll = (C: Any): Any =>
  function Demo() {
    return (
      <C maxHeight={180} fade aria-label="来源">
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8, fontSize: 14 }}>
          {sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </C>
    );
  };
export const scrollArea = both(SAc, SAx, makeScroll);

/* ---------- Separator ---------- */
const makeSeparator = (C: Any): Any =>
  function Demo() {
    return (
      <div style={stack}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
          <span>12 次运行</span>
          <C orientation="vertical" />
          <span>1 次失败</span>
          <C orientation="vertical" />
          <span>$3.70</span>
        </div>
        <C>或者</C>
      </div>
    );
  };
export const separator = both(SEc, SEx, makeSeparator);

/* ---------- Tree View ---------- */
const files = [
  {
    id: "prompts",
    label: "prompts",
    icon: <Glyph icon={Folder01Icon} />,
    children: [
      { id: "prompts/system", label: "system.md", icon: <Glyph icon={File01Icon} /> },
      { id: "prompts/tools", label: "tools.md", icon: <Glyph icon={File01Icon} /> },
    ],
  },
  { id: "agent", label: "agent.yaml", icon: <Glyph icon={CodeIcon} />, meta: "2 KB" },
  { id: "runs", label: "runs", icon: <Glyph icon={Folder01Icon} />, children: [{ id: "runs/1", label: "2026-12-13.json", icon: <Glyph icon={File01Icon} />, meta: "48 KB" }] },
];
const makeTree = (C: Any): Any =>
  function Demo() {
    const [selected, setSelected] = useState<string | null>("prompts/system");
    return <C aria-label="工作区" items={files} defaultExpanded={["prompts"]} selected={selected} onSelect={(id: string) => setSelected(id)} />;
  };
export const treeView = both(TVc, TVx, makeTree);

/* ---------- Card ---------- */
const makeCard = (Card: Any, Header: Any, Content: Any, Footer: Any): Any =>
  function Demo() {
    return fit(
      440,
      <Card>
        <Header title="工单分诊" description="对新工单分类并起草首条回复" action={<span aria-hidden="true">⋯</span>} />
        <Content>本周 142 个工单 · 解决率 96%</Content>
        <Footer>
          运行中 · 2 分钟前开始
          <span style={{ marginInlineStart: "auto", fontSize: 13, fontWeight: 600 }}>打开</span>
        </Footer>
      </Card>,
    );
  };
export const card: DemoPair = {
  clean: makeCard(CDc, CHc, CCc, CFc),
  classic: makeCard(CDx, CHx, CCx, CFx),
};

/* ---------- Tips Panel ---------- */
const makeTips = (C: Any, Kbd: Any): Any =>
  function Demo() {
    const [closed, setClosed] = useState(false);
    if (closed)
      return (
        <div style={{ textAlign: "center" }}>
          <span style={{ fontSize: 13, opacity: 0.6, cursor: "pointer" }} onClick={() => setClosed(false)}>
            面板已关闭 · 点击重新打开
          </span>
        </div>
      );
    return (
      <C
        tips={[
          { id: "search", title: "快速搜索", description: <>按 <Kbd>⌘K</Kbd> 跳到任何地方。</>, action: "试试" },
          { id: "pro", title: "需要更多组件？", description: "解锁全部 Agent 组件和整屏模板。", action: "查看 Pro", primary: true },
        ]}
        onClose={() => setClosed(true)}
      />
    );
  };
export const tipsPanel: DemoPair = { clean: makeTips(TPc, KBc), classic: makeTips(TPx, KBx) };

/* ---------- Button ---------- */
const makeButton = (C: Any): Any =>
  function Demo() {
    const [loading, setLoading] = useState(false);
    return (
      <div style={{ display: "grid", gap: 12, justifyContent: "center", justifyItems: "center" }}>
        <div style={row}>
          <C>保存修改</C>
          <C variant="secondary">次级</C>
          <C variant="ghost">取消</C>
          <C variant="destructive">删除</C>
        </div>
        <div style={row}>
          <C size="sm">小</C>
          <C size="md">中</C>
          <C size="lg">大</C>
          <C loading={loading} onClick={() => setLoading(true)}>
            {loading ? "保存中" : "带加载态"}
          </C>
          {loading && (
            <span style={{ fontSize: 13, opacity: 0.6, cursor: "pointer" }} onClick={() => setLoading(false)}>
              重置
            </span>
          )}
        </div>
      </div>
    );
  };
export const button = both(BTc, BTx, makeButton);

/* ---------- Icon Button ---------- */
const makeIconButton = (C: Any): Any =>
  function Demo() {
    const [pinned, setPinned] = useState(false);
    return (
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <C variant="secondary" icon={Search01Icon} label="搜索" />
        <C variant="secondary" icon={PinIcon} label="只看置顶" pressed={pinned} onClick={() => setPinned((p) => !p)} />
        <C variant="primary" icon={PlusSignIcon} label="新建运行" />
      </div>
    );
  };
export const iconButton = both(IBc, IBx, makeIconButton);

/* ---------- Reaction Bar ---------- */
const makeReaction = (C: Any): Any =>
  function Demo() {
    const [r, setR] = useState({ like: { count: 128, active: false }, comment: { count: 12 }, repost: { count: 7, active: true }, share: { count: 3 } });
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <C
          reactions={r}
          onReact={(key: string, state: any) => setR((prev: any) => ({ ...prev, [key]: { ...prev[key], count: (prev[key]?.count ?? 0) + (state.active ? 1 : -1), active: state.active } }))}
        />
      </div>
    );
  };
export const reactionBar = both(RBc, RBx, makeReaction);

/* ---------- Toggle Group ---------- */
const makeToggle = (C: Any): Any =>
  function Demo() {
    const [status, setStatus] = useState(["running", "needs-you"]);
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <C
          aria-label="显示哪些运行"
          value={status}
          onChange={setStatus}
          items={[
            { value: "running", label: "运行中" },
            { value: "needs-you", label: "需要你" },
            { value: "done", label: "已完成" },
            { value: "failed", label: "失败" },
          ]}
        />
      </div>
    );
  };
export const toggleGroup = both(TGc, TGx, makeToggle);

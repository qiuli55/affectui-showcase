import { ComponentType, useState } from "react";
import type { DemoPair } from "./types";
import { fit, stack } from "./helpers";
import { DecisionInbox as DIc } from "@affectui/components/decision-inbox-clean";
import { DecisionInbox as DIx } from "@affectui/components/decision-inbox";
import { EmailDraft as EDc } from "@affectui/components/email-draft-clean";
import { EmailDraft as EDx } from "@affectui/components/email-draft";
import { ToolCallCard as TCc, ToolCallGroup as TGc } from "@affectui/components/tool-call-card-clean";
import { ToolCallCard as TCx, ToolCallGroup as TGx } from "@affectui/components/tool-call-card";
import { ThinkingLoader as TLc } from "@affectui/components/thinking-loader-clean";
import { ThinkingLoader as TLx } from "@affectui/components/thinking-loader";
import { SmartRecommendation as SRc } from "@affectui/components/smart-recommendation-clean";
import { SmartRecommendation as SRx } from "@affectui/components/smart-recommendation";
import { CommentThread as CTc } from "@affectui/components/comment-thread-clean";
import { CommentThread as CTx } from "@affectui/components/comment-thread";
import { MessageActions as MAc, MessageText as MTc } from "@affectui/components/message-actions-clean";
import { MessageActions as MAx, MessageText as MTx } from "@affectui/components/message-actions";
import { Button as Bc } from "@affectui/components/button-clean";
import { Button as Bx } from "@affectui/components/button";

type Any = ComponentType<any>;

/* ---------- Decision Inbox ---------- */
const makeDecisionInbox = (C: Any): Any =>
  function Demo() {
    const seed = [
      {
        id: "renewal",
        title: "为设计团队续费 Figma？",
        detail: "12 个席位 · 每年 $1,800 · 5 天后到期",
        primary: "续费",
        secondary: "调整席位",
      },
      {
        id: "deploy",
        title: "允许把修复部署到生产环境？",
        detail: "1 个文件改动 · 已通过全部测试",
        primary: "部署",
        secondary: "先看看 diff",
      },
      {
        id: "meeting",
        title: "替你回复这封会议邀请？",
        detail: "周四 14:00 · 与 Northwind 的 Jonas",
        primary: "接受",
        secondary: "拒绝",
      },
    ];
    const [decisions, setDecisions] = useState(seed);
    return fit(
      420,
      <C
        decisions={decisions}
        onDecide={(d: any) => {
          setDecisions((prev) => prev.filter((x) => x.id !== d.id));
          setTimeout(() => setDecisions((prev) => (prev.length ? prev : seed)), 1400);
        }}
      />,
    );
  };
export const decisionInbox: DemoPair = { clean: makeDecisionInbox(DIc), classic: makeDecisionInbox(DIx) };

/* ---------- Email Draft ---------- */
const makeEmailDraft = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [sent, setSent] = useState(false);
    return (
      <div style={stack}>
        {fit(
          420,
          <C
            reference="SUB-1182"
            account="Northwind Logistics"
            amount="$8,900"
            status="5 天后续费"
            agent="续费助理"
            contacts={[{ name: "Jonas Weber", email: "jonas@northwind.io" }]}
            attachment="Renewal-quote.pdf"
            link={{ label: "查看报价", href: "#quote" }}
            onSend={() => setSent(true)}
          />,
        )}
        {sent && <Btn onClick={() => setSent(false)}>已发送 · 再演示一次</Btn>}
      </div>
    );
  };
export const emailDraft: DemoPair = {
  clean: makeEmailDraft(EDc, Bc),
  classic: makeEmailDraft(EDx, Bx),
};

/* ---------- Tool Call Card ---------- */
const makeToolCalls = (Card: Any, Group: Any): Any =>
  function Demo() {
    const [retrying, setRetrying] = useState(false);
    const [retried, setRetried] = useState(false);
    return fit(
      440,
      <Group defaultOpen>
        <Card
          name="search_web"
          summary="搜索「2026 CRM 定价」"
          status="success"
          duration={1840}
          args={{ query: "2026 CRM pricing", limit: 8 }}
          result={{ hits: 8, top: "crmpricing.com/2026" }}
        />
        <Card
          name="read_file"
          summary="读取 contracts/renewal.pdf"
          status={retrying ? "running" : retried ? "success" : "error"}
          error={retrying || retried ? undefined : "文件被占用，读取失败"}
          args={{ path: "contracts/renewal.pdf" }}
          result={retried ? { pages: 12, amount: "$8,900" } : undefined}
          duration={retried ? 920 : undefined}
          startedAt={retrying ? Date.now() : undefined}
          onRetry={() => {
            setRetrying(true);
            setTimeout(() => {
              setRetrying(false);
              setRetried(true);
            }, 1600);
          }}
        />
        <Card name="send_email" summary="给 Jonas 发送续费提醒" status="running" startedAt={Date.now() - 4200} args={{ to: "jonas@northwind.io" }} />
      </Group>,
    );
  };
export const toolCallCard: DemoPair = {
  clean: makeToolCalls(TCc, TGc),
  classic: makeToolCalls(TCx, TGx),
};

/* ---------- Thinking Loader ---------- */
const makeThinking = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [done, setDone] = useState(false);
    return (
      <div style={stack}>
        <C phases={["思考中", "搜索网页", "阅读来源", "撰写回复"]} interval={2200} done={done} />
        {done && <Btn onClick={() => setDone(false)}>重新播放</Btn>}
      </div>
    );
  };
export const thinkingLoader: DemoPair = { clean: makeThinking(TLc, Bc), classic: makeThinking(TLx, Bx) };

/* ---------- Smart Recommendation ---------- */
const makeRecommend = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [picked, setPicked] = useState<string | null>(null);
    if (picked)
      return (
        <div style={stack}>
          <span style={{ fontSize: 14 }}>已选择：{picked === "incremental" ? "增量同步" : "全量刷新"}</span>
          <Btn onClick={() => setPicked(null)}>撤销</Btn>
        </div>
      );
    return fit(
      420,
      <C
        options={[
          { id: "incremental", label: "增量同步", reason: "只有 4% 的行有变化。", signal: 3 },
          { id: "full", label: "全量刷新", reason: "重建全部数据表。", signal: 1 },
        ]}
        onAccept={(o: any) => setPicked(o.id)}
      />,
    );
  };
export const smartRecommendation: DemoPair = { clean: makeRecommend(SRc, Bc), classic: makeRecommend(SRx, Bx) };

/* ---------- Comment Thread ---------- */
const makeThread = (C: Any): Any =>
  function Demo() {
    const me = { name: "林晓", avatar: undefined };
    const atlas = { name: "Atlas", assistant: true };
    const seed = [
      { id: "m1", author: me, createdAt: Date.now() - 1000 * 60 * 42, text: "这个报价里的 12 个席位包含 Viewer 吗？" },
      {
        id: "m2",
        author: atlas,
        createdAt: Date.now() - 1000 * 60 * 40,
        text: "包含。Viewer 不计入付费席位，当前 12 个席位对应的是 9 个 Editor + 3 个 Admin。",
        status: "已核对合同附件第 3 页",
        details: ["Editor × 9", "Admin × 3", "Viewer 不限量"],
      },
    ];
    const [messages, setMessages] = useState<any[]>(seed);
    return fit(
      440,
      <C
        title="续费报价"
        messages={messages}
        currentUser={me}
        assistant={atlas}
        onReply={async (text: string) => {
          await new Promise((r) => setTimeout(r, 1400));
          return {
            id: `m-${Date.now()}`,
            author: atlas,
            createdAt: Date.now(),
            text: text.includes("折扣")
              ? "年付可以申请 8% 折扣，我可以直接在报价里更新。"
              : "收到，我会把这个要求记进续费备注里。",
          };
        }}
      />,
    );
  };
export const commentThread: DemoPair = { clean: makeThread(CTc), classic: makeThread(CTx) };

/* ---------- Message Actions ---------- */
const makeMessageActions = (Actions: Any, Text: Any): Any =>
  function Demo() {
    const versions = ["先把范围定小一点：只同步 4 个核心表。", "建议先只同步 4 个核心表，其余下周再接入。"];
    const [version, setVersion] = useState(1);
    const [note, setNote] = useState("");
    return (
      <div data-ui-message style={stack}>
        <div style={{ fontSize: 15, lineHeight: 1.6 }}>
          <Text version={version}>{versions[version]}</Text>
        </div>
        <Actions
          text={versions[version]}
          versions={versions}
          version={version}
          onVersionChange={setVersion}
          onRegenerate={() => setNote("已重新生成")}
          onFeedback={(kind: any) => setNote(kind === "up" ? "感谢反馈 👍" : kind === "down" ? "已记录差评" : "")}
        />
        {note && <span style={{ fontSize: 13, opacity: 0.7 }}>{note}</span>}
      </div>
    );
  };
export const messageActions: DemoPair = {
  clean: makeMessageActions(MAc, MTc),
  classic: makeMessageActions(MAx, MTx),
};

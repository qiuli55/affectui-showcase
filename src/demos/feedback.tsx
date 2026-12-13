import { ComponentType, useState } from "react";
import type { DemoPair } from "./types";
import { fit, stack } from "./helpers";
import { Calendar03Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { Dialog as DLc } from "@affectui/components/dialog-clean";
import { Dialog as DLx } from "@affectui/components/dialog";
import { EmptyState as ESc } from "@affectui/components/empty-state-clean";
import { EmptyState as ESx } from "@affectui/components/empty-state";
import { NotificationStack as NSc } from "@affectui/components/notification-stack-clean";
import { NotificationStack as NSx } from "@affectui/components/notification-stack";
import { ProgressTracker as PTc } from "@affectui/components/progress-tracker-clean";
import { ProgressTracker as PTx } from "@affectui/components/progress-tracker";
import { Loading as LDc, Skeleton as SKc } from "@affectui/components/skeleton-clean";
import { Loading as LDx, Skeleton as SKx } from "@affectui/components/skeleton";
import { Spinner as SPc } from "@affectui/components/spinner-clean";
import { Spinner as SPx } from "@affectui/components/spinner";
import { Tooltip as TTc } from "@affectui/components/tooltip-clean";
import { Tooltip as TTx } from "@affectui/components/tooltip";
import { IconButton as IBc } from "@affectui/components/icon-button-clean";
import { IconButton as IBx } from "@affectui/components/icon-button";
import { Button as Bc } from "@affectui/components/button-clean";
import { Button as Bx } from "@affectui/components/button";

type Any = ComponentType<any>;

/* ---------- Dialog ---------- */
const makeDialog = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [open, setOpen] = useState(false);
    const [saved, setSaved] = useState("");
    const [name, setName] = useState("续费助理");
    return (
      <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "center" }}>
        <C
          open={open}
          onOpenChange={setOpen}
          trigger={<Btn variant="secondary">编辑 Agent</Btn>}
          title="编辑 Agent"
          description="修改会从下一次运行开始生效。"
          footer={
            <>
              <Btn variant="secondary" onClick={() => setOpen(false)}>
                取消
              </Btn>
              <Btn
                onClick={() => {
                  setSaved(name);
                  setOpen(false);
                }}
              >
                保存
              </Btn>
            </>
          }
        >
          <label style={{ display: "grid", gap: 6 }}>
            <span style={{ fontSize: 13 }}>名称</span>
            <input aria-label="名称" value={name} onChange={(e: any) => setName(e.target.value)} />
          </label>
        </C>
        {saved && <span style={{ fontSize: 13, opacity: 0.7 }}>已保存为「{saved}」</span>}
      </div>
    );
  };
export const dialog: DemoPair = { clean: makeDialog(DLc, Bc), classic: makeDialog(DLx, Bx) };

/* ---------- Empty State ---------- */
const makeEmpty = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [created, setCreated] = useState(false);
    if (created)
      return (
        <div style={stack}>
          <span style={{ fontSize: 14 }}>已创建 1 个计划任务。</span>
          <Btn variant="secondary" onClick={() => setCreated(false)}>
            清空重来
          </Btn>
        </div>
      );
    return (
      <C
        icon={Calendar03Icon}
        title="还没有计划任务"
        text="你让 Agent 定期执行的任务会出现在这里，并显示下一次运行时间。"
        action={
          <Btn variant="secondary" size="sm" onClick={() => setCreated(true)}>
            新建计划任务
          </Btn>
        }
      />
    );
  };
export const emptyState: DemoPair = { clean: makeEmpty(ESc, Bc), classic: makeEmpty(ESx, Bx) };

/* ---------- Notification Stack ---------- */
const seed = [
  { id: "maintenance", badge: "公告", title: "计划内维护", text: "周日 02:00–03:00（UTC）将短暂停机。", action: { label: "查看状态", href: "#status" }, pattern: "grid" as const },
  { id: "done", badge: "完成", title: "续费报价已生成", text: "Atlas 已为 SUB-1182 生成报价，等待你确认。", action: { label: "打开", href: "#quote" } },
  { id: "failed", badge: "失败", title: "2 封邮件未能发送", text: "收件人服务器暂时不可用，已自动重试 3 次。" },
];
const makeNotices = (C: Any): Any =>
  function Demo() {
    const [notices, setNotices] = useState(seed);
    return (
      <div style={{ minHeight: 150, display: "grid", placeItems: "center" }}>
        {notices.length ? (
          <C notices={notices} onDismiss={(n: any) => setNotices((prev) => prev.filter((x) => x.id !== n.id))} />
        ) : (
          <span style={{ fontSize: 13, opacity: 0.6, cursor: "pointer" }} onClick={() => setNotices(seed)}>
            全部已读 · 点击重新演示
          </span>
        )}
      </div>
    );
  };
export const notificationStack: DemoPair = { clean: makeNotices(NSc), classic: makeNotices(NSx) };

/* ---------- Progress Tracker ---------- */
const makeProgress = (C: Any): Any =>
  function Demo() {
    const [steps, setSteps] = useState([
      { id: "tools", label: "连接你导入的工具", done: true },
      { id: "notify", label: "开启通知" },
      { id: "project", label: "创建一个项目" },
      { id: "invite", label: "邀请团队成员" },
    ]);
    return (
      <C
        title="开始使用"
        steps={steps}
        onChange={(next: any) => setSteps(next)}
      />
    );
  };
export const progressTracker: DemoPair = { clean: makeProgress(PTc), classic: makeProgress(PTx) };

/* ---------- Skeleton ---------- */
const makeSkeleton = (Loading: Any, Skeleton: Any): Any =>
  function Demo() {
    return (
      <Loading label="正在加载运行记录">
        {[212, 164, 176].map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <Skeleton width={18} height={18} radius={5} />
            <Skeleton line width={w} height={10} />
          </div>
        ))}
      </Loading>
    );
  };
export const skeleton: DemoPair = { clean: makeSkeleton(LDc, SKc), classic: makeSkeleton(LDx, SKx) };

/* ---------- Spinner ---------- */
const makeSpinner = (C: Any, Btn: Any): Any =>
  function Demo() {
    const [busy, setBusy] = useState(false);
    return (
      <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
        <Btn onClick={() => setBusy(true)} loading={busy}>
          {busy ? "正在连接" : "连接 GitHub"}
        </Btn>
        {!busy && (
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center", fontSize: 13 }}>
            <C size={12} label="检查域名" /> 检查域名
          </span>
        )}
        {busy && (
          <span style={{ fontSize: 13, opacity: 0.6, cursor: "pointer" }} onClick={() => setBusy(false)}>
            重置
          </span>
        )}
      </div>
    );
  };
export const spinner: DemoPair = { clean: makeSpinner(SPc, Bc), classic: makeSpinner(SPx, Bx) };

/* ---------- Tooltip ---------- */
const makeTooltip = (C: Any, IB: Any): Any =>
  function Demo() {
    const [msg, setMsg] = useState("");
    return (
      <div style={{ display: "flex", gap: 14, alignItems: "center", justifyContent: "center" }}>
        <C content="搜索运行记录" shortcut="⌘K" side="bottom">
          <IB variant="secondary" icon={Search01Icon} label="搜索运行记录" onClick={() => setMsg("打开了搜索")} />
        </C>
        {msg && <span style={{ fontSize: 13, opacity: 0.7 }}>{msg}</span>}
      </div>
    );
  };
export const tooltip: DemoPair = { clean: makeTooltip(TTc, IBc), classic: makeTooltip(TTx, IBx) };

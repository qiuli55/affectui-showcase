import { ComponentType, useState } from "react";
import type { DemoPair } from "./types";
import { fit, stack, Glyph } from "./helpers";
import { Folder01Icon, File01Icon, CodeIcon, MoreHorizontalIcon, Settings02Icon, Logout01Icon } from "@hugeicons/core-free-icons";
import { Breadcrumb as BCc } from "@affectui/components/breadcrumb-clean";
import { Breadcrumb as BCx } from "@affectui/components/breadcrumb";
import { ContextMenu as CMc } from "@affectui/components/context-menu-clean";
import { ContextMenu as CMx } from "@affectui/components/context-menu";
import { DropdownMenu as DMc } from "@affectui/components/dropdown-menu-clean";
import { DropdownMenu as DMx } from "@affectui/components/dropdown-menu";
import { Pagination as PGc } from "@affectui/components/pagination-clean";
import { Pagination as PGx } from "@affectui/components/pagination";
import { Popover as POc } from "@affectui/components/popover-clean";
import { Popover as POx } from "@affectui/components/popover";
import { ProfileMenu as PMc } from "@affectui/components/profile-menu-clean";
import { ProfileMenu as PMx } from "@affectui/components/profile-menu";
import { SegmentedControl as SCc } from "@affectui/components/segmented-control-clean";
import { SegmentedControl as SCx } from "@affectui/components/segmented-control";

type Any = ComponentType<any>;
const both = (clean: Any, classic: Any, make: (C: Any) => Any): DemoPair => ({ clean: make(clean), classic: make(classic) });

/* ---------- Breadcrumb ---------- */
const makeBreadcrumb = (C: Any): Any =>
  function Demo() {
    return (
      <C
        items={[
          { label: "Agents", href: "#agents" },
          { label: "续费助理", href: "#agent" },
          { label: "运行记录", href: "#runs" },
          { label: "SUB-1182 续费" },
        ]}
      />
    );
  };
export const breadcrumb = both(BCc, BCx, makeBreadcrumb);

/* ---------- Context Menu ---------- */
const makeContextMenu = (C: Any): Any =>
  function Demo() {
    const files = [
      { id: "f1", name: "system.md" },
      { id: "f2", name: "tools.md" },
      { id: "f3", name: "agent.yaml" },
    ];
    const [last, setLast] = useState("");
    return (
      <div style={stack}>
        <span style={{ fontSize: 13, opacity: 0.65 }}>长按或右键下面的文件</span>
        <C
          aria-label="文件操作"
          items={(target: any) => {
            const id = (target as HTMLElement).closest<HTMLElement>("[data-file]")?.dataset.file;
            const file = files.find((f) => f.id === id);
            if (!file) return [{ label: "新建文件", onSelect: () => setLast("新建文件") }];
            return [
              { label: "打开", onSelect: () => setLast(`打开 ${file.name}`) },
              { label: "复制链接", onSelect: () => setLast("已复制链接") },
              { label: "复制副本", onSelect: () => setLast("已创建副本") },
              { label: "删除文件", danger: true, divider: true, onSelect: () => setLast(`删除 ${file.name}`) },
            ];
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 6 }}>
            {files.map((f) => (
              <li key={f.id}>
                <button type="button" data-file={f.id} style={{ width: "100%", textAlign: "left" }}>
                  {f.name}
                </button>
              </li>
            ))}
          </ul>
        </C>
        {last && <span style={{ fontSize: 13, opacity: 0.7 }}>刚才选择了：{last}</span>}
      </div>
    );
  };
export const contextMenu = both(CMc, CMx, makeContextMenu);

/* ---------- Dropdown Menu ---------- */
const makeDropdown = (C: Any): Any =>
  function Demo() {
    const [last, setLast] = useState("");
    return (
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 12, alignItems: "center" }}>
        {last && <span style={{ fontSize: 13, opacity: 0.7 }}>{last}</span>}
        <C
          align="end"
          items={[
            { label: "重新运行", shortcut: "⌘R", onSelect: () => setLast("重新运行") },
            { label: "创建副本", onSelect: () => setLast("创建副本") },
            {
              label: "移动到",
              icon: Folder01Icon,
              divider: true,
              submenu: [
                { label: "客户跟进", checked: true, onSelect: () => setLast("移到 客户跟进") },
                { label: "归档", onSelect: () => setLast("移到 归档") },
              ],
            },
            { label: "删除运行", danger: true, divider: true, onSelect: () => setLast("删除运行") },
          ]}
          trigger={({ triggerProps }: any) => (
            <button type="button" aria-label="运行操作" {...triggerProps} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              操作 <Glyph icon={MoreHorizontalIcon} />
            </button>
          )}
        />
      </div>
    );
  };
export const dropdownMenu = both(DMc, DMx, makeDropdown);

/* ---------- Pagination ---------- */
const makePagination = (C: Any): Any =>
  function Demo() {
    const [page, setPage] = useState(3);
    const [pageSize, setPageSize] = useState(25);
    return <C page={page} onPageChange={setPage} total={312} pageSize={pageSize} pageSizes={[25, 50, 100]} onPageSizeChange={setPageSize} />;
  };
export const pagination = both(PGc, PGx, makePagination);

/* ---------- Popover ---------- */
const makePopover = (C: Any): Any =>
  function Demo() {
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [invited, setInvited] = useState("");
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <span style={{ display: "inline-flex" }}>
          <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            邀请成员
          </button>
          <C open={open} onClose={() => setOpen(false)} align="end" width={300} title="邀请加入工作区" description="对方会收到一封包含加入链接的邮件。">
            <form
              onSubmit={(e: any) => {
                e.preventDefault();
                setInvited(email);
                setOpen(false);
              }}
              style={{ display: "grid", gap: 10 }}
            >
              <input type="email" value={email} onChange={(e: any) => setEmail(e.target.value)} placeholder="name@company.com" aria-label="邮箱地址" />
              <button type="submit">发送邀请</button>
            </form>
          </C>
        </span>
        {invited && <span style={{ marginLeft: 12, fontSize: 13, opacity: 0.7 }}>已邀请 {invited}</span>}
      </div>
    );
  };
export const popover = both(POc, POx, makePopover);

/* ---------- Profile Menu ---------- */
const makeProfile = (C: Any): Any =>
  function Demo() {
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <C
          name="林晓"
          email="xiao.lin@fastmail.com"
          items={[
            { id: "settings", label: "设置", icon: <Glyph icon={Settings02Icon} />, onSelect: () => {} },
            { id: "logout", label: "退出登录", icon: <Glyph icon={Logout01Icon} />, onSelect: () => {} },
          ]}
          setup={{ done: 3, total: 5, next: "添加头像", onContinue: () => {} }}
        />
      </div>
    );
  };
export const profileMenu = both(PMc, PMx, makeProfile);

/* ---------- Segmented Control ---------- */
const makeSegmented = (C: Any): Any =>
  function Demo() {
    const [section, setSection] = useState("overview");
    return (
      <div style={stack}>
        <C
          aria-label="仪表盘分区"
          kind="tabs"
          value={section}
          onChange={setSection}
          options={[
            { value: "overview", label: "概览", controls: "panel-demo" },
            { value: "analytics", label: "分析", controls: "panel-demo" },
            { value: "notifications", label: "通知", count: 3, controls: "panel-demo" },
          ]}
        />
        <div id="panel-demo" style={{ fontSize: 14, opacity: 0.75, padding: "12px 14px", borderRadius: 12, border: "1px dashed rgba(128,128,128,.4)" }}>
          {section === "overview" ? "概览：今天 12 次运行，1 次失败。" : section === "analytics" ? "分析：平均耗时 2.4 分钟，成本 $0.31。" : "通知：3 条等待你处理。"}
        </div>
      </div>
    );
  };
export const segmentedControl = both(SCc, SCx, makeSegmented);

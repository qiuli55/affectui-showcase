import { ComponentType, useState } from "react";
import type { DemoPair } from "./types";
import { fit, stack, row } from "./helpers";
import { Checkbox as CBc } from "@affectui/components/checkbox-clean";
import { Checkbox as CBx } from "@affectui/components/checkbox";
import { ColorPicker as CPc } from "@affectui/components/color-picker-clean";
import { ColorPicker as CPx } from "@affectui/components/color-picker";
import { DatePicker as DPc } from "@affectui/components/date-picker-clean";
import { DatePicker as DPx } from "@affectui/components/date-picker";
import { FilterMenu as FMc } from "@affectui/components/filter-menu-clean";
import { FilterMenu as FMx } from "@affectui/components/filter-menu";
import { FormField as FFc } from "@affectui/components/form-field-clean";
import { FormField as FFx } from "@affectui/components/form-field";
import { NumberInput as NIc } from "@affectui/components/number-input-clean";
import { NumberInput as NIx } from "@affectui/components/number-input";
import { OtpInput as OTPc } from "@affectui/components/otp-input-clean";
import { OtpInput as OTPx } from "@affectui/components/otp-input";
import { Select as SEc } from "@affectui/components/select-clean";
import { Select as SEx } from "@affectui/components/select";
import { Switch as SWc } from "@affectui/components/switch-clean";
import { Switch as SWx } from "@affectui/components/switch";
import { TagInput as TIc } from "@affectui/components/tag-input-clean";
import { TagInput as TIx } from "@affectui/components/tag-input";
import { TextArea as TAc } from "@affectui/components/text-area-clean";
import { TextArea as TAx } from "@affectui/components/text-area";
import { TextField as TFc } from "@affectui/components/text-field-clean";
import { TextField as TFx } from "@affectui/components/text-field";
import { TimePicker as TPc } from "@affectui/components/time-picker-clean";
import { TimePicker as TPx } from "@affectui/components/time-picker";
import { Rating as RTc } from "@affectui/components/rating-clean";
import { Rating as RTx } from "@affectui/components/rating";

type Any = ComponentType<any>;
const both = (clean: Any, classic: Any, make: (C: Any) => Any): DemoPair => ({ clean: make(clean), classic: make(classic) });

/* ---------- Checkbox ---------- */
const makeCheckbox = (C: Any): Any =>
  function Demo() {
    const all = ["被提及", "需要审批", "每日摘要"];
    const [picked, setPicked] = useState<string[]>(["需要审批"]);
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: "grid", gap: 10 }}>
        <legend style={{ padding: 0, marginBottom: 6, fontSize: 13, fontWeight: 600 }}>邮件通知我关于</legend>
        <C
          label="全部"
          checked={picked.length === all.length}
          indeterminate={picked.length > 0 && picked.length < all.length}
          onChange={() => setPicked(picked.length === all.length ? [] : all)}
        />
        {all.map((id) => (
          <C
            key={id}
            label={id}
            checked={picked.includes(id)}
            onChange={(e: any) => setPicked((p) => (e.target.checked ? [...p, id] : p.filter((x) => x !== id)))}
          />
        ))}
      </fieldset>
    );
  };
export const checkbox = both(CBc, CBx, makeCheckbox);

/* ---------- Color Picker ---------- */
const makeColor = (C: Any): Any =>
  function Demo() {
    const [color, setColor] = useState("#0190fe");
    return (
      <div style={row}>
        <span style={{ width: 28, height: 28, borderRadius: 8, background: color, boxShadow: "0 0 0 1px rgba(128,128,128,.35)" }} />
        <C
          label="Agent 颜色"
          value={color}
          onValueChange={setColor}
          presets={[
            { value: "#0190fe", label: "蓝" },
            { value: "#13b3a0", label: "青" },
            { value: "#e8b000", label: "琥珀" },
            { value: "#a651f0", label: "紫" },
          ]}
          align="end"
        />
      </div>
    );
  };
export const colorPicker = both(CPc, CPx, makeColor);

/* ---------- Date Picker ---------- */
const makeDate = (C: Any): Any =>
  function Demo() {
    const [day, setDay] = useState<Date | null>(null);
    const weekend = (d: Date) => d.getDay() === 0 || d.getDay() === 6;
    return fit(360, <C label="首次运行" value={day} onChange={setDay} min={new Date()} isDateDisabled={weekend} hint="研究助理只在工作日运行。" name="firstRun" />);
  };
export const datePicker = both(DPc, DPx, makeDate);

/* ---------- Filter Menu ---------- */
const makeFilter = (C: Any): Any =>
  function Demo() {
    const [filters, setFilters] = useState<Record<string, string[]>>({});
    return (
      <C
        groups={[
          { id: "stage", label: "阶段", options: [{ id: "new", label: "新线索" }, { id: "won", label: "已成交" }] },
          { id: "size", label: "金额", chipPrefix: "金额：", options: [{ id: "s", label: "5 万以下" }, { id: "l", label: "50 万以上" }] },
          { id: "owner", label: "负责人", options: [{ id: "me", label: "我" }, { id: "team", label: "团队" }] },
        ]}
        value={filters}
        onChange={setFilters}
      />
    );
  };
export const filterMenu = both(FMc, FMx, makeFilter);

/* ---------- Form Field ---------- */
const makeFormField = (C: Any): Any =>
  function Demo() {
    const [name, setName] = useState("");
    const [budget, setBudget] = useState("40");
    const over = Number(budget) > 100;
    return (
      <div style={stack}>
        <C label="Agent 名称" required counter={`${name.length}/40`}>
          <input value={name} maxLength={40} onChange={(e: any) => setName(e.target.value)} placeholder="例如：续费助理" />
        </C>
        <C label="单次运行预算" hint="单位美元，用完即停止。" error={over ? "当前套餐每次运行最多 $100。" : undefined}>
          <input inputMode="decimal" value={budget} onChange={(e: any) => setBudget(e.target.value)} />
        </C>
      </div>
    );
  };
export const formField = both(FFc, FFx, makeFormField);

/* ---------- Number Input ---------- */
const makeNumber = (C: Any): Any =>
  function Demo() {
    const [tokens, setTokens] = useState<number | null>(32000);
    const [budget, setBudget] = useState<number | null>(25);
    return (
      <div style={stack}>
        <C label="每次运行的最大 token 数" unit="tokens" value={tokens} onValueChange={setTokens} min={1000} max={200000} step={1000} hint="回答到这里就会停下。" />
        <C label="每次运行预算" prefix="$" value={budget} onValueChange={setBudget} min={0} max={100} step={5} formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
      </div>
    );
  };
export const numberInput = both(NIc, NIx, makeNumber);

/* ---------- OTP Input ---------- */
const makeOtp = (C: Any): Any =>
  function Demo() {
    const [code, setCode] = useState("");
    const [status, setStatus] = useState<"idle" | "verifying" | "success" | "error">("idle");
    return (
      <C
        value={code}
        onChange={(next: string) => {
          setCode(next);
          if (status === "error" && next) setStatus("idle");
        }}
        onComplete={() => {
          setStatus("verifying");
          setTimeout(() => setStatus("success"), 900);
        }}
        status={status}
        errorMessage="验证码不对，请重试。"
        separator
        onResend={() => setStatus("idle")}
        resendIn={30}
      />
    );
  };
export const otpInput = both(OTPc, OTPx, makeOtp);

/* ---------- Select ---------- */
const makeSelect = (C: Any): Any =>
  function Demo() {
    const [model, setModel] = useState<string | null>("auto");
    return (
      <C
        label="默认模型"
        options={[
          { value: "auto", label: "自动", description: "每条消息自动选择最合适的模型" },
          { value: "opus", label: "Claude Opus", description: "适合困难、长上下文的问题" },
          { value: "custom", label: "自定义模型", description: "请先添加一个端点", disabled: true },
        ]}
        value={model}
        onChange={setModel}
        name="model"
      />
    );
  };
export const select = both(SEc, SEx, makeSelect);

/* ---------- Switch ---------- */
const makeSwitch = (C: Any): Any =>
  function Demo() {
    const [digest, setDigest] = useState(true);
    const [sound, setSound] = useState(false);
    return (
      <div style={stack}>
        <C placement="end" label="每日摘要" description="等待审批、运行成功或失败的通知" checked={digest} onChange={(e: any) => setDigest(e.target.checked)} />
        <C placement="end" label="运行完成时提示音" checked={sound} onChange={(e: any) => setSound(e.target.checked)} />
      </div>
    );
  };
export const switchDemo = both(SWc, SWx, makeSwitch);

/* ---------- Tag Input ---------- */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const makeTags = (C: Any): Any =>
  function Demo() {
    const [emails, setEmails] = useState<string[]>(["lena@fastmail.com"]);
    return (
      <C
        label="邀请成员"
        value={emails}
        onChange={setEmails}
        placeholder="name@company.com"
        avatar
        splitOnSpace
        max={10}
        normalize={(t: string) => t.trim().toLowerCase()}
        validate={(t: string) => (EMAIL.test(t) ? true : `「${t}」看起来不像邮箱地址。`)}
        name="emails"
      />
    );
  };
export const tagInput = both(TIc, TIx, makeTags);

/* ---------- Text Area ---------- */
const makeTextArea = (C: Any): Any =>
  function Demo() {
    const [text, setText] = useState("我们的客户主要是 50–500 人的 B2B 团队，回复时请使用正式但友好的语气。");
    return (
      <C
        label="公司背景"
        hint="会附加到这个工作区的每次对话里。"
        value={text}
        onChange={(e: any) => setText(e.target.value)}
        maxLength={2000}
        counter
        minRows={3}
        maxRows={8}
        expandable
      />
    );
  };
export const textArea = both(TAc, TAx, makeTextArea);

/* ---------- Text Field ---------- */
const makeTextField = (C: Any): Any =>
  function Demo() {
    const [slug, setSlug] = useState("acme-team");
    const valid = /^[a-z0-9-]*$/.test(slug);
    return (
      <div style={stack}>
        <C label="工作区名称" name="name" maxLength={32} counter clearable required placeholder="Acme" />
        <C label="工作区地址" prefix="acme.app/" value={slug} onChange={(e: any) => setSlug(e.target.value)} hint="只能使用小写字母、数字和短横线。" error={valid ? undefined : "只能使用小写字母、数字和短横线。"} />
        <C label="API 密钥" value="sk-live-4f8a2c91" readOnly copyable />
      </div>
    );
  };
export const textField = both(TFc, TFx, makeTextField);

/* ---------- Time Picker ---------- */
const makeTime = (C: Any): Any =>
  function Demo() {
    const [time, setTime] = useState<string | null>("09:30");
    return fit(360, <C label="运行时间" value={time} onChange={setTime} step={15} hint="每个工作日，按你所在的时区。" name="runAt" />);
  };
export const timePicker = both(TPc, TPx, makeTime);

/* ---------- Rating ---------- */
const makeRating = (C: Any): Any =>
  function Demo() {
    const [stars, setStars] = useState<number | null>(null);
    return (
      <div style={row}>
        <C aria-label="为这次运行评分" value={stars} onValueChange={setStars} />
        <span style={{ fontSize: 13, opacity: 0.7 }}>{stars ? `${stars} / 5` : "点一下试试"}</span>
      </div>
    );
  };
export const rating = both(RTc, RTx, makeRating);

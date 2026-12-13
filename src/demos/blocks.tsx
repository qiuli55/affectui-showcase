import { ComponentType } from "react";
import type { CSSProperties } from "react";
import type { DemoPair } from "./types";
import { avatar, mark } from "./helpers";
import { LogoMarquee as LMc } from "@affectui/blocks/logo-marquee-clean";
import { LogoMarquee as LMx } from "@affectui/blocks/logo-marquee";
import { TestimonialWall as TWc } from "@affectui/blocks/testimonial-wall-clean";
import { TestimonialWall as TWx } from "@affectui/blocks/testimonial-wall";

type Any = ComponentType<any>;
const both = (clean: Any, classic: Any, make: (C: Any) => Any): DemoPair => ({ clean: make(clean), classic: make(classic) });

const logos = [
  { name: "Vercel", svg: mark("Vercel", "#ffffff") },
  { name: "Linear", svg: mark("Linear", "#5E6AD2") },
  { name: "Stripe", svg: mark("Stripe", "#635BFF") },
  { name: "Figma", svg: mark("Figma", "#F24E1E") },
  { name: "Notion", svg: mark("Notion", "#f5f5f5") },
  { name: "GitHub", svg: mark("GitHub", "#c9d1d9") },
  { name: "Slack", svg: mark("Slack", "#36C5F0") },
  { name: "HubSpot", svg: mark("HubSpot", "#FF7A59") },
];

const makeMarquee = (C: Any): Any =>
  function Demo() {
    return (
      <div style={{ overflow: "hidden", margin: "0 -20px" }}>
        <p style={{ margin: "0 0 12px", textAlign: "center", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", opacity: 0.55 }}>这些团队在使用</p>
        <C logos={logos} rows={2} speed={36} labels="beside" />
      </div>
    );
  };
export const logoMarquee = both(LMc, LMx, makeMarquee);

const quotes = [
  { quote: "我们用一个迭代就替换掉了三套半成品内部组件库。", name: "Lena Hartmann", role: "设计负责人", company: "Fieldnote", rating: 5 },
  { quote: "动效是没人注意到的那部分，而这正是重点。", name: "Jonas Weber", role: "资深工程师", company: "Ledgerline", verified: true },
  { quote: "Agent 的界面终于不用每次从零画了。", name: "林晓", role: "产品经理", company: "北辰科技" },
  { quote: "单文件复制进来就能改，省掉了无数次样式对齐。", name: "Theo Brandt", role: "前端工程师", company: "Mosaic" },
  { quote: "深色模式和无障碍是开箱即用的，省心。", name: "Nora Kim", role: "设计工程师", company: "Sundial", rating: 5 },
  { quote: "我们的 Agent 工作台一周就上线了。", name: "Finn Okafor", role: "技术合伙人", company: "Relay", verified: true },
].map((q) => ({ ...q, avatar: avatar(q.name) }));

const makeWall = (C: Any): Any =>
  function Demo() {
    return (
      <div style={{ "--ui-twc-height": "440px", overflow: "hidden", margin: "0 -20px" } as CSSProperties}>
        <C items={quotes} speed={22} columns={2} />
      </div>
    );
  };
export const testimonialWall = both(TWc, TWx, makeWall);

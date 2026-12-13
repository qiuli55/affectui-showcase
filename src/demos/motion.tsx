import { ComponentType } from "react";
import type { DemoPair } from "./types";
import { GridBackground } from "@affectui/motion/grid-background";
import { NumberTicker } from "@affectui/motion/number-ticker";
import { Skeleton as ShimmerSkeleton, ShimmerText } from "@affectui/motion/shimmer-loader";
import { TextReveal } from "@affectui/motion/text-reveal";

type Any = ComponentType<any>;

export const gridBackground: DemoPair = {
  clean: () => (
    <div style={{ margin: "0 -20px", borderRadius: 0 }}>
      <GridBackground size={44} direction="diagonal">
        <section style={{ display: "grid", placeItems: "center", minHeight: 220, textAlign: "center", padding: 24 }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 26, letterSpacing: -0.5 }}>建在稳定的网格之上</h3>
            <p style={{ margin: "8px 0 0", fontSize: 14, opacity: 0.65 }}>背景缓缓漂移，边缘自然淡出</p>
          </div>
        </section>
      </GridBackground>
    </div>
  ),
};

export const numberTicker: DemoPair = {
  clean: () => (
    <div style={{ textAlign: "center", padding: "8px 0" }}>
      <p style={{ margin: 0, fontSize: 44, fontWeight: 600, letterSpacing: -1.5, fontVariantNumeric: "tabular-nums" }}>
        <NumberTicker value={1284600} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
      </p>
      <p style={{ margin: 0, fontSize: 13, opacity: 0.6 }}>本月由 Agent 促成的续费金额</p>
    </div>
  ),
};

export const shimmerLoader: DemoPair = {
  clean: () => (
    <div style={{ display: "grid", gap: 18, justifyContent: "center", justifyItems: "start", padding: "8px 0" }}>
      <div aria-busy="true" style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <ShimmerSkeleton circle width={40} height={40} />
        <div style={{ display: "grid", gap: 8 }}>
          <ShimmerSkeleton width={140} height={11} />
          <ShimmerSkeleton width={90} height={9} />
        </div>
      </div>
      <div style={{ fontSize: 16 }}>
        <ShimmerText>正在生成摘要…</ShimmerText>
      </div>
    </div>
  ),
};

export const textReveal: DemoPair = {
  clean: () => (
    <div style={{ textAlign: "center", padding: "8px 0" }}>
      <TextReveal as="h3" text="文字，一个一个地抵达。" />
    </div>
  ),
};

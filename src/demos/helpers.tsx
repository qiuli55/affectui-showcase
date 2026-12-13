import type { CSSProperties, ReactNode } from "react";
import { createElement } from "react";

export type HugeIcon = readonly (readonly [string, Record<string, string | number>])[];

/** 把 Hugeicons 的图标数据画成内联 SVG（图标库导出的是数据，不是组件） */
export const Glyph = ({ icon, size = 16 }: { icon: HugeIcon; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" focusable="false" aria-hidden="true" style={{ flex: "none" }}>
    {icon.map(([tag, attrs], i) =>
      createElement(tag, { ...attrs, key: i, ...("strokeWidth" in attrs ? { strokeWidth: 1.9 } : null) }),
    )}
  </svg>
);

const PALETTE = ["#0190fe", "#13b3a0", "#e8b000", "#a651f0", "#f0574a", "#3d8b5d"];

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => Array.from(w).find((c) => /[\p{L}\p{N}]/u.test(c)))
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const pick = (key: string) => {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
};

/** 头像占位：内联 SVG，不依赖任何图片文件 */
export const avatar = (name: string, bg = pick(name)) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="${bg}"/><text x="48" y="61" font-family="system-ui,-apple-system,sans-serif" font-size="34" font-weight="600" fill="#fff" text-anchor="middle">${initials(name)}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

/** 封面占位：渐变 + 标题 */
export const cover = (title: string, a: string, b: string) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="320" fill="url(#g)"/><circle cx="250" cy="70" r="60" fill="#fff" fill-opacity=".14"/><circle cx="60" cy="260" r="90" fill="#000" fill-opacity=".12"/><text x="28" y="282" font-family="system-ui,-apple-system,sans-serif" font-size="26" font-weight="600" fill="#fff">${title}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

/** Logo 占位：圆形色块 + 首字母 */
export const mark = (name: string, color = pick(name)): ReactNode => (
  <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
    <circle cx="16" cy="16" r="16" fill={color} fill-opacity=".16" />
    <circle cx="16" cy="16" r="15" fill="none" stroke={color} stroke-width="2" />
    <text
      x="16"
      y="21.5"
      textAnchor="middle"
      fontFamily="system-ui,-apple-system,sans-serif"
      fontSize="14"
      fontWeight="700"
      fill={color}
    >
      {name.slice(0, 1)}
    </text>
  </svg>
);

export const center: CSSProperties = { display: "grid", placeItems: "center", padding: "12px 0" };
export const row: CSSProperties = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 };
export const stack: CSSProperties = { display: "grid", gap: 14 };

/** 包一层宽度约束，让桌面向的组件在手机上也能完整展示 */
export const fit = (max: number, child: ReactNode) => (
  <div style={{ maxWidth: max, margin: "0 auto", width: "100%" }}>{child}</div>
);

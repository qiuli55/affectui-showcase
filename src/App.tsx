import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CATS, ITEMS, hasClassic, demoFor, type Category, type Item } from "./registry";

const FAV_KEY = "affectui-favs-v1";
const THEME_KEY = "affectui-theme";
const STYLE_KEY = "affectui-style";
type Style = "clean" | "classic";
type Filter = "all" | "fav" | Category;

/** ?theme=light|dark、?style=clean|classic、?cat=agent 可直接指定初始状态 */
const params = new URLSearchParams(location.search);
const paramTheme = params.get("theme");
const paramStyle = params.get("style");

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* 存储不可用时忽略 */
  }
}
function usePersistent<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => read(key, initial));
  useEffect(() => write(key, value), [key, value]);
  return [value, setValue] as const;
}
function systemDark() {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return true;
  }
}
function initialDark() {
  if (paramTheme === "light") return false;
  if (paramTheme === "dark") return true;
  const stored = read<boolean | null>(THEME_KEY, null);
  return stored === null ? systemDark() : stored;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  }
}

/* ---------- 图标（1.6px 线宽，统一视觉） ---------- */
const iconPaths: Record<string, ReactNode> = {
  search: <><circle cx="11" cy="11" r="6.2" /><path d="m15.6 15.6 4.1 4.1" /></>,
  bookmark: <path d="M7 4.8c0-.99.8-1.8 1.8-1.8h6.4c1 0 1.8.81 1.8 1.8V20l-5-3.4L7 20V4.8Z" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.6v2M12 19.4v2M21.4 12h-2M4.6 12h-2M18.6 5.4l-1.4 1.4M6.8 17.2l-1.4 1.4M18.6 18.6l-1.4-1.4M6.8 6.8 5.4 5.4" /></>,
  moon: <path d="M20 12.3A8.1 8.1 0 0 1 11.7 4a8.1 8.1 0 1 0 8.3 8.3Z" />,
  code: <><path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4" /></>,
  copy: <><rect x="9" y="9" width="10" height="10" rx="2" /><path d="M5 15V6a1 1 0 0 1 1-1h9" /></>,
  check: <path d="m5 12.5 4.2 4.2L19 6.7" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  arrow: <path d="M7 17 17 7M8.5 7H17v8.5" />,
};
function Icon({ name, size = 18, filled = false }: { name: keyof typeof iconPaths; size?: number; filled?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
}

/* ---------- 懒挂载的预览 ---------- */
function Preview({ slug, style }: { slug: string; style: Style }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "700px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Demo = demoFor(slug, style);
  return (
    <div className="preview" ref={ref}>
      {near && Demo ? <Demo key={style} /> : <div className="preview-ph" aria-hidden="true" />}
    </div>
  );
}

/* ---------- 代码抽屉 ---------- */
type SheetState = { item: Item; style: Style } | null;

function CodeSheet({ state, onClose }: { state: SheetState; onClose: () => void }) {
  const [copied, setCopied] = useState<"cmd" | "import" | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = state?.item;
  const classic = item ? hasClassic(item.slug) : false;
  const variant = state?.style === "classic" && classic ? "" : classic ? "-clean" : "";
  const cmd = item ? `npx shadcn@latest add https://www.affectui.com/r/${item.slug}${variant}.json` : "";
  const imp = item ? `import { ${item.en.replace(/\s+/g, "")} } from "@/components/ui/${item.slug}${variant}"` : "";

  useEffect(() => {
    if (!state) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let stillOpen = true;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const onPop = () => {
      stillOpen = false;
      onClose();
    };
    history.pushState({ sheet: true }, "");
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPop);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      // 由系统返回键关闭时，历史已经回退过，不能再退一次
      if (stillOpen) history.back();
    };
  }, [state, onClose]);

  if (!state || !item) return null;

  const copy = async (which: "cmd" | "import") => {
    if (await copyText(which === "cmd" ? cmd : imp)) {
      setCopied(which);
      setTimeout(() => setCopied(null), 1400);
    }
  };

  return (
    <div className="sheet-layer">
      <div className="scrim" onClick={onClose} aria-hidden="true" />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={`${item.zh} 的代码`}>
        <div className="grabber" />
        <div className="sheet-head">
          <div>
            <h3>{item.zh}</h3>
            <p>
              {item.en} · {state.style === "classic" && classic ? "Classic" : "Clean"} 风格
            </p>
          </div>
          <button ref={closeRef} className="sheet-close" onClick={onClose} aria-label="关闭">
            <Icon name="close" size={16} />
          </button>
        </div>

        <p className="sheet-label">安装</p>
        <div className="cmd">
          <code>{cmd}</code>
          <button className="copy" onClick={() => copy("cmd")} aria-label="复制安装命令">
            <Icon name={copied === "cmd" ? "check" : "copy"} size={15} />
          </button>
        </div>

        <p className="sheet-label">导入</p>
        <div className="cmd">
          <code>{imp}</code>
          <button className="copy" onClick={() => copy("import")} aria-label="复制导入语句">
            <Icon name={copied === "import" ? "check" : "copy"} size={15} />
          </button>
        </div>

        <a className="sheet-link" href={`https://www.affectui.com/components/${item.slug}`} target="_blank" rel="noreferrer">
          在官网查看文档 <Icon name="arrow" size={13} />
        </a>
      </div>
    </div>
  );
}

function Tab({ on, onClick, children }: { on: boolean; onClick: (e: React.MouseEvent<HTMLButtonElement>) => void; children: ReactNode }) {
  return (
    <button className={`tab ${on ? "on" : ""}`} onClick={onClick}>
      {children}
    </button>
  );
}

/** 点分类时把它滚到可视中间，避免选中项藏在屏幕外 */
function onTab(pick: () => void) {
  return (e: React.MouseEvent<HTMLButtonElement>) => {
    pick();
    e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };
}

/* ---------- 组件卡片 ---------- */
function Card({ item, style, fav, onFav, onCode }: { item: Item; style: Style; fav: boolean; onFav: () => void; onCode: () => void }) {
  return (
    <article className="card" id={item.slug}>
      <Preview slug={item.slug} style={style} />
      <div className="card-body">
        <div className="card-title-row">
          <div style={{ minWidth: 0 }}>
            <h3>{item.zh}</h3>
            <span className="card-en">{item.en}</span>
          </div>
          <button className={`bookmark ${fav ? "on" : ""}`} onClick={onFav} aria-pressed={fav} aria-label={fav ? "取消收藏" : "收藏"}>
            <Icon name="bookmark" size={18} filled={fav} />
          </button>
        </div>
        <p className="card-desc">{item.desc}</p>
        <div className="card-meta">
          <span className="tag">{CATS.find((c) => c.id === item.cat)?.label}</span>
          <span className="slug">{item.slug}</span>
          <button className="code-btn" onClick={onCode} aria-haspopup="dialog">
            <Icon name="code" size={14} /> 代码
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [dark, setDark] = usePersistent<boolean>(THEME_KEY, initialDark());
  const [style, setStyle] = usePersistent<Style>(STYLE_KEY, paramStyle === "classic" ? "classic" : "clean");
  const [favs, setFavs] = usePersistent<string[]>(FAV_KEY, []);
  const [filter, setFilter] = useState<Filter>(() => {
    const c = params.get("cat");
    if (c === "fav") return "fav";
    return CATS.some((x) => x.id === c) ? (c as Category) : "all";
  });
  const [q, setQ] = useState("");
  const [sheet, setSheet] = useState<SheetState>(() => {
    const slug = params.get("sheet");
    const item = slug ? ITEMS.find((it) => it.slug === slug) : undefined;
    return item ? { item, style: paramStyle === "classic" ? "classic" : "clean" } : null;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", dark ? "#08080a" : "#fafafa");
    (window as any).Android?.setBars?.(!dark);
  }, [dark]);

  const toggleFav = useCallback(
    (slug: string) => setFavs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [setFavs],
  );

  const closeSheet = useCallback(() => setSheet(null), []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ITEMS.filter((it) => {
      if (filter === "fav" && !favs.includes(it.slug)) return false;
      if (filter !== "all" && filter !== "fav" && it.cat !== filter) return false;
      if (!needle) return true;
      return [it.zh, it.en, it.slug, it.desc, ...(it.tags ?? [])].join(" ").toLowerCase().includes(needle);
    });
  }, [filter, q, favs]);

  return (
    <>
      <header className="top">
        <div className="brand-row">
          <div className="brand">
            <svg className="mark" viewBox="0 0 64 64" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5">
              <circle cx="32" cy="32" r="15" />
              <circle cx="32" cy="32" r="4" fill="currentColor" stroke="none" />
            </svg>
            <div>
              <h1>affectUI</h1>
              <span className="eyebrow">Component Library · 离线预览</span>
            </div>
          </div>
          <button className="icon-btn" onClick={() => setDark((d) => !d)} aria-label={dark ? "切换到浅色" : "切换到深色"}>
            <Icon name={dark ? "sun" : "moon"} size={18} />
          </button>
        </div>

        <label className="search">
          <Icon name="search" size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索组件、标签或描述" aria-label="搜索组件" />
          {q && (
            <button className="clear" onClick={() => setQ("")} aria-label="清空搜索">
              <Icon name="close" size={12} />
            </button>
          )}
        </label>

        <div className="tabs-wrap">
          <nav className="tabs" aria-label="分类">
            <Tab on={filter === "all"} onClick={onTab(() => setFilter("all"))}>
              全部
            </Tab>
            <Tab on={filter === "fav"} onClick={onTab(() => setFilter("fav"))}>
              收藏{favs.length ? ` ${favs.length}` : ""}
            </Tab>
            {CATS.map((c) => (
              <Tab key={c.id} on={filter === c.id} onClick={onTab(() => setFilter(c.id))}>
                {c.label}
              </Tab>
            ))}
          </nav>
          <div className="style-seg" role="radiogroup" aria-label="风格">
            <button className={style === "clean" ? "on" : ""} onClick={() => setStyle("clean")} role="radio" aria-checked={style === "clean"}>
              Clean
            </button>
            <button className={style === "classic" ? "on" : ""} onClick={() => setStyle("classic")} role="radio" aria-checked={style === "classic"}>
              Classic
            </button>
          </div>
        </div>
      </header>

      <main className="list">
        {q.trim() && <p className="result-line">找到 {filtered.length} 个结果</p>}

        {filtered.length === 0 && (
          <div className="empty">
            <Icon name="bookmark" size={28} />
            <p>
              {filter === "fav" && !q
                ? "还没有收藏。点卡片右上角的书签，喜欢的组件会收在这里。"
                : `没有找到「${q}」`}
            </p>
            <button
              className="btn"
              onClick={() => {
                setQ("");
                setFilter("all");
              }}
            >
              查看全部组件
            </button>
          </div>
        )}

        {filtered.map((it) => (
          <Card
            key={it.slug}
            item={it}
            style={style}
            fav={favs.includes(it.slug)}
            onFav={() => toggleFav(it.slug)}
            onCode={() => setSheet({ item: it, style })}
          />
        ))}

        <footer className="foot">
          <p>affectUI · MIT 开源 · 作者 Florian Höller</p>
          <p>
            <a href="https://github.com/flohoeller/affectui" target="_blank" rel="noreferrer">
              GitHub
            </a>
            {" · "}
            <a href="https://www.affectui.com" target="_blank" rel="noreferrer">
              官网
            </a>
            {" · "}
            {ITEMS.length} 个免费组件
          </p>
        </footer>
      </main>

      <CodeSheet state={sheet} onClose={closeSheet} />
    </>
  );
}

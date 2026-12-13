import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CATS, ITEMS, hasClassic, demoFor, type Category, type Item } from "./registry";

const FAV_KEY = "affectui-favs-v1";
const THEME_KEY = "affectui-theme";
const STYLE_KEY = "affectui-style";
type Style = "clean" | "classic";
type Filter = "all" | "fav" | Category;

/** ?theme=light|dark 和 ?style=clean|classic 可以直接指定初始状态，方便分享链接 */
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

/* ---------- 图标 ---------- */
const paths: Record<string, ReactNode> = {
  search: <path d="M11 4a7 7 0 0 1 5.2 11.7l4 4-1.1 1.1-4-4A7 7 0 1 1 11 4Zm0 1.6a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8Z" />,
  heart: <path d="M12 20.3 4.9 13a4.6 4.6 0 0 1 0-6.5 4.5 4.5 0 0 1 6.4 0l.7.7.7-.7a4.5 4.5 0 0 1 6.4 0 4.6 4.6 0 0 1 0 6.5Z" />,
  sun: <path d="M12 17a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm0 1.6c.4 0 .8.3.8.8v2.1a.8.8 0 0 1-1.6 0v-2.1c0-.5.4-.8.8-.8Zm0-13.9c-.4 0-.8-.3-.8-.8V1.8a.8.8 0 0 1 1.6 0v2.1c0 .5-.4.8-.8.8ZM5.5 18.6a.8.8 0 0 1-1.1-1.1l1.5-1.5a.8.8 0 1 1 1.1 1.1ZM18.1 6a.8.8 0 0 1-1.1-1.1l1.5-1.5a.8.8 0 1 1 1.1 1.1ZM4.4 11.2a.8.8 0 0 1 0 1.6H2.3a.8.8 0 0 1 0-1.6Zm17.3 0a.8.8 0 0 1 0 1.6h-2.1a.8.8 0 0 1 0-1.6ZM5.9 4.4a.8.8 0 0 1 1.1 1.1L5.5 7a.8.8 0 0 1-1.1-1.1Z" />,
  moon: <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5 8.5 8.5 0 1 0 20.5 14.6Z" />,
  code: <path d="m8.5 7.5-5 4.5 5 4.5 1.1-1.2L5.7 12l3.9-3.3Zm7 0-1.1 1.2 3.9 3.3-3.9 3.3 1.1 1.2 5-4.5ZM13.7 5.6l-4 13 1.6.5 4-13Z" />,
  copy: <path d="M8 7.5A2.5 2.5 0 0 1 10.5 5h5A2.5 2.5 0 0 1 18 7.5v5a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 8 12.5Zm1.6 0v5a.9.9 0 0 0 .9.9h5a.9.9 0 0 0 .9-.9v-5a.9.9 0 0 0-.9-.9h-5a.9.9 0 0 0-.9.9ZM6 9.5H4.5v9a1 1 0 0 0 1 1h9V18h-8a.5.5 0 0 1-.5-.5Z" />,
  check: <path d="m9.3 16.2-4.6-4.6 1.1-1.1 3.5 3.5 8.3-8.3 1.1 1.1Z" />,
  close: <path d="M6.4 5.3 12 10.9l5.6-5.6 1.1 1.1L13.1 12l5.6 5.6-1.1 1.1L12 13.1l-5.6 5.6-1.1-1.1L10.9 12 5.3 6.4Z" />,
  chevron: <path d="m7 9.5 5 5 5-5-1.1-1.1L12 12.3 8.1 8.4Z" />,
};
function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {paths[name]}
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
    const io = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: "700px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Demo = demoFor(slug, style);
  return (
    <div className="preview" ref={ref}>
      {near && Demo ? (
        <Demo key={style} />
      ) : (
        <div className="preview-ph" aria-hidden="true" />
      )}
    </div>
  );
}

/* ---------- 组件卡片 ---------- */
function Card({ item, style, fav, onFav }: { item: Item; style: Style; fav: boolean; onFav: () => void }) {
  const [code, setCode] = useState(false);
  const [copied, setCopied] = useState<"cmd" | "import" | null>(null);
  const classic = hasClassic(item.slug);
  const variant = style === "classic" && classic ? "" : classic ? "-clean" : "";
  const cmd = `npx shadcn@latest add https://www.affectui.com/r/${item.slug}${variant}.json`;
  const imp = `import { ${item.en.replace(/\s+/g, "")} } from "@/components/ui/${item.slug}${variant}"`;

  const copy = async (which: "cmd" | "import") => {
    if (await copyText(which === "cmd" ? cmd : imp)) {
      setCopied(which);
      setTimeout(() => setCopied(null), 1400);
    }
  };

  return (
    <article className="card" id={item.slug}>
      <div className="card-head">
        <div className="card-title">
          <h3>{item.zh}</h3>
          <span className="card-en">
            {item.en}
            {classic && <i className={`style-dot ${style}`} title={style === "classic" ? "Classic 风格" : "Clean 风格"} />}
          </span>
        </div>
        <button className={`icon-btn fav ${fav ? "on" : ""}`} onClick={onFav} aria-pressed={fav} aria-label={fav ? "取消收藏" : "收藏"}>
          <Icon name="heart" size={20} />
        </button>
      </div>

      <Preview slug={item.slug} style={style} />

      <p className="card-desc">{item.desc}</p>

      <div className="card-foot">
        <span className="card-cat">{CATS.find((c) => c.id === item.cat)?.label}</span>
        <span className="card-slug">{item.slug}</span>
        <button className={`link-btn ${code ? "open" : ""}`} onClick={() => setCode((v) => !v)} aria-expanded={code}>
          <Icon name="code" size={16} /> 代码
          <Icon name="chevron" size={14} />
        </button>
      </div>

      {code && (
        <div className="code-panel">
          <div className="code-row">
            <code>{cmd}</code>
            <button className="copy-btn" onClick={() => copy("cmd")} aria-label="复制安装命令">
              <Icon name={copied === "cmd" ? "check" : "copy"} size={16} />
            </button>
          </div>
          <div className="code-row">
            <code>{imp}</code>
            <button className="copy-btn" onClick={() => copy("import")} aria-label="复制导入语句">
              <Icon name={copied === "import" ? "check" : "copy"} size={16} />
            </button>
          </div>
          <a className="code-link" href={`https://www.affectui.com/components/${item.slug}`} target="_blank" rel="noreferrer">
            在官网查看文档 ↗
          </a>
        </div>
      )}
    </article>
  );
}

export default function App() {
  const [dark, setDark] = usePersistent<boolean>(THEME_KEY, paramTheme === "light" ? false : true);
  const [style, setStyle] = usePersistent<Style>(STYLE_KEY, paramStyle === "classic" ? "classic" : "clean");
  const [favs, setFavs] = usePersistent<string[]>(FAV_KEY, []);
  const [filter, setFilter] = useState<Filter>(() => {
    const c = params.get("cat");
    if (c === "fav") return "fav";
    return CATS.some((x) => x.id === c) ? (c as Category) : "all";
  });
  const [q, setQ] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", dark ? "#0b0c0f" : "#f6f7f8");
    (window as any).Android?.setBars?.(!dark);
  }, [dark]);

  const toggleFav = useCallback(
    (slug: string) => setFavs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug])),
    [setFavs],
  );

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
            <svg className="logo" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">
              <circle cx="32" cy="32" r="14" fill="none" stroke="currentColor" strokeWidth="5" />
              <circle cx="32" cy="32" r="4.5" fill="currentColor" />
            </svg>
            <div>
              <h1>affectUI</h1>
              <p>{ITEMS.length} 个免费组件 · 手机预览</p>
            </div>
          </div>
          <button className="icon-btn" onClick={() => setDark((d) => !d)} aria-label={dark ? "切换到浅色" : "切换到深色"}>
            <Icon name={dark ? "sun" : "moon"} />
          </button>
        </div>

        <nav className="chips" aria-label="分类">
          <button className={`chip ${filter === "all" ? "on" : ""}`} onClick={() => setFilter("all")}>
            全部
          </button>
          <button className={`chip ${filter === "fav" ? "on" : ""}`} onClick={() => setFilter("fav")}>
            收藏{favs.length ? ` ${favs.length}` : ""}
          </button>
          {CATS.map((c) => (
            <button key={c.id} className={`chip ${filter === c.id ? "on" : ""}`} onClick={() => setFilter(c.id)}>
              {c.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="controls">
        <label className="search">
          <Icon name="search" size={18} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索组件，如「审批」「dialog」「loading」" aria-label="搜索组件" />
          {q && (
            <button className="icon-btn sm" onClick={() => setQ("")} aria-label="清空搜索">
              <Icon name="close" size={16} />
            </button>
          )}
        </label>

        <div className="controls-row">
          <div className="seg" role="radiogroup" aria-label="风格">
            <button className={style === "clean" ? "on" : ""} onClick={() => setStyle("clean")} role="radio" aria-checked={style === "clean"}>
              Clean
            </button>
            <button className={style === "classic" ? "on" : ""} onClick={() => setStyle("classic")} role="radio" aria-checked={style === "classic"}>
              Classic
            </button>
          </div>
          <span className="count">{filtered.length} 项</span>
        </div>
      </section>

      <main className="list">
        {filtered.length === 0 && (
          <div className="empty">
            <p>{filter === "fav" && !q ? "还没有收藏。点亮卡片右上角的爱心，喜欢的组件就会出现在这里。" : `没有找到「${q}」`}</p>
            <button
              className="btn"
              onClick={() => {
                setQ("");
                setFilter("all");
              }}
            >
              查看全部
            </button>
          </div>
        )}
        {filtered.map((it) => (
          <Card key={it.slug} item={it} style={style} fav={favs.includes(it.slug)} onFav={() => toggleFav(it.slug)} />
        ))}
        <footer className="foot">
          <p>affectUI · MIT 开源 · 作者 Florian Höller</p>
          <p>
            <a href="https://github.com/flohoeller/affectui" target="_blank" rel="noreferrer">
              GitHub 仓库
            </a>
            {" · "}
            <a href="https://www.affectui.com" target="_blank" rel="noreferrer">
              官网
            </a>
          </p>
        </footer>
      </main>
    </>
  );
}

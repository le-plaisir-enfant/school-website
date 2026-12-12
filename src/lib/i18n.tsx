import { type ReactNode, createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { type Dictionary, type Person, type ProgramTab, en } from "@/content/en";
import { fr } from "@/content/fr";
import { IMAGES, SITE } from "@/content/site";

export type Lang = "en" | "fr";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
];

const DICTS: Record<Lang, Dictionary> = { en, fr };
const KEY = "lpe-lang";
const EVENT = "lpe-lang-change";

const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
};
const read = (): Lang => {
  const saved = window.localStorage.getItem(KEY);
  return saved === "fr" ? saved : "en";
};

/* ───────── Content edited in the MIS (Website/CMS) ───────── */

/** Empty in development (Vite proxies /api); set VITE_API_URL to the MIS backend address for production. */
const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");
const CACHE = "lpe-content";

interface RemoteItem {
  id: string;
  type: "NEWS" | "ANNOUNCEMENT" | "EVENT" | "LEADERSHIP" | string;
  language: string;
  title: string;
  summary: string;
  body: string;
  details?: string;
  imageUrl: string;
  images: string[];
  dateLabel: string;
  timeLabel: string;
}
interface Remote {
  site?: Record<string, string>;
  images?: Record<string, string | string[]>;
  text?: Record<string, Record<string, string>>;
  items?: RemoteItem[];
}

export type Site = typeof SITE;
export const SOCIAL_KEYS = ["facebook", "instagram", "x", "youtube", "tiktok"] as const;
export type Images = typeof IMAGES;

/** Pictures uploaded in the MIS are served by the backend. */
const asset = (url?: string) => (url && url.startsWith("/api/") ? API_URL + url : url || undefined);

/** Replace one text, addressed like "about.historyText" or "admissions.dates.0.date". Unknown places are ignored. */
function setPath(root: unknown, path: string, value: string) {
  const keys = path.split(".");
  let node = root as Record<string, unknown> | undefined;
  for (const k of keys.slice(0, -1)) {
    node = node?.[k] as Record<string, unknown> | undefined;
    if (!node || typeof node !== "object") return;
  }
  const last = keys[keys.length - 1];
  if (node && typeof node[last] === "string") node[last] = value;
}

/** "Title: description" per line; a line ending with ":" starts a new group of points. */
function programSections(details: string, fallbackHeading: string): NonNullable<ProgramTab["sections"]> {
  const sections: NonNullable<ProgramTab["sections"]> = [];
  for (const line of details.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)) {
    if (line.endsWith(":")) {
      sections.push({ heading: line.slice(0, -1).trim(), items: [] });
      continue;
    }
    if (!sections.length) sections.push({ heading: fallbackHeading, items: [] });
    const cut = line.indexOf(":");
    sections[sections.length - 1].items.push(cut < 0 ? { title: line, text: "" } : { title: line.slice(0, cut).trim(), text: line.slice(cut + 1).trim() });
  }
  return sections.filter((s) => s.items.length);
}

function compose(lang: Lang, remote: Remote | null) {
  const out = { t: DICTS[lang], site: SITE, images: IMAGES, people: [] as Person[] };
  if (!remote) return out;

  const t = structuredClone(DICTS[lang]);
  for (const [path, value] of Object.entries(remote.text?.[lang] ?? {})) if (value) setPath(t, path, value);

  // A language with no items of its own shows the English ones; with none at all the built-in content stays.
  const of = (type: string) => {
    const all = (remote.items ?? []).filter((i) => i.type === type);
    const own = all.filter((i) => i.language === lang);
    return own.length ? own : all.filter((i) => i.language === "en");
  };
  const notices = of("ANNOUNCEMENT");
  if (notices.length) t.news.noticeItems = notices.map((i) => ({ title: i.title, date: i.dateLabel, time: i.timeLabel, short: i.summary || i.body, text: i.body || i.summary, image: asset(i.imageUrl) ?? "" }));
  // News is written once and shown to every visitor, whatever language they read in.
  const news = (remote.items ?? []).filter((i) => i.type === "NEWS");
  if (news.length) t.news.newsItems = news.map((i) => ({ title: i.title, text: i.body || i.summary, image: asset(i.imageUrl) ?? "" }));
  const events = of("EVENT");
  if (events.length)
    t.gallery.items = events.map((i) => ({ title: i.title, date: i.dateLabel, text: i.body || i.summary, photos: [i.imageUrl, ...(i.images ?? [])].map(asset).filter((p): p is string => !!p) }));
  const programs = of("PROGRAM");
  if (programs.length) {
    t.home.programs = programs.map((i) => ({ title: i.title, ages: i.dateLabel, text: i.summary }));
    t.academics.tabs = programs.map((i) => ({
      tab: i.title,
      heading: i.dateLabel ? `${i.title} [${i.dateLabel}]` : i.title,
      intro: i.body,
      items: [],
      sections: programSections(i.details ?? "", t.academics.programsHeading),
    }));
  }
  out.people = of("LEADERSHIP").map((i) => ({ name: i.title, role: i.summary, bio: i.body, image: asset(i.imageUrl) }));

  const pic = (k: string) => asset(typeof remote.images?.[k] === "string" ? (remote.images[k] as string) : undefined);
  const hero = Array.isArray(remote.images?.hero) ? remote.images.hero.map(asset).filter((p): p is string => !!p) : [];
  out.t = t;
  out.site = { ...SITE, ...Object.fromEntries(Object.entries(remote.site ?? {}).filter(([k, v]) => k in SITE && v)) };
  // Once the school has entered its own pages, only those are shown (not the built-in placeholders).
  if (SOCIAL_KEYS.some((k) => remote.site?.[k])) for (const k of SOCIAL_KEYS) out.site[k] = remote.site?.[k] ?? "";
  out.images = {
    ...IMAGES,
    ...Object.fromEntries((["logo", "banner", "about", "philosophy", "history", "academics", "admissions"] as const).flatMap((k) => (pic(k) ? [[k, pic(k)]] : []))),
    ...(hero.length ? { hero } : {}),
  };
  return out;
}

/** Loads the editable content once; the last copy is kept so returning visitors see it immediately. */
function useRemote() {
  const [remote, setRemote] = useState<Remote | null>(() => {
    try {
      return JSON.parse(window.localStorage.getItem(CACHE) ?? "null") as Remote | null;
    } catch {
      return null;
    }
  });
  useEffect(() => {
    const stop = new AbortController();
    fetch(`${API_URL}/api/public/website`, { signal: stop.signal })
      .then((r) => (r.ok ? (r.json() as Promise<Remote>) : Promise.reject(new Error(String(r.status)))))
      .then((data) => {
        setRemote(data);
        window.localStorage.setItem(CACHE, JSON.stringify(data));
      })
      .catch(() => undefined); // The MIS is unreachable: the built-in content stays.
    return () => stop.abort();
  }, []);
  return remote;
}

interface Content {
  lang: Lang;
  t: Dictionary;
  setLang: (l: Lang) => void;
  site: Site;
  images: Images;
  /** Staff added in the MIS. Empty until the school adds them. */
  people: Person[];
}

const LangContext = createContext<Content>({ lang: "en", t: en, setLang: () => undefined, site: SITE, images: IMAGES, people: [] });

/** The visitor's language choice is remembered in the browser. */
export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => "en");
  const remote = useRemote();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const value = useMemo<Content>(
    () => ({
      lang,
      ...compose(lang, remote),
      setLang: (l: Lang) => {
        window.localStorage.setItem(KEY, l);
        window.dispatchEvent(new Event(EVENT));
      },
    }),
    [lang, remote],
  );
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useT = () => useContext(LangContext);

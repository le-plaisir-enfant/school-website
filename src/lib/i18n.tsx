"use client";

import { type ReactNode, createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { type Dictionary, en } from "@/content/en";
import { fr } from "@/content/fr";
import { rw } from "@/content/rw";

export type Lang = "en" | "fr" | "rw";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "rw", label: "Kinyarwanda" },
];

/** Fill the gaps of a partial translation with English. Lists are taken whole. */
function merge<T>(base: T, over: unknown): T {
  if (over === undefined) return base;
  if (Array.isArray(base) || typeof base !== "object" || base === null) return over as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = merge(out[k], v);
  return out as T;
}

const DICTS: Record<Lang, Dictionary> = { en, fr, rw: merge(en, rw) };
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
  return saved === "fr" || saved === "rw" ? saved : "en";
};

const LangContext = createContext<{ lang: Lang; t: Dictionary; setLang: (l: Lang) => void }>({ lang: "en", t: en, setLang: () => undefined });

/** The visitor's language choice is remembered in the browser. */
export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, read, () => "en");
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = (l: Lang) => {
    window.localStorage.setItem(KEY, l);
    window.dispatchEvent(new Event(EVENT));
  };
  return <LangContext.Provider value={{ lang, t: DICTS[lang], setLang }}>{children}</LangContext.Provider>;
}

export const useT = () => useContext(LangContext);

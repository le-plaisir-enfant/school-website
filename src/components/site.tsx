"use client";

import { ArrowUp, ChevronDown, Clock, Globe, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { IMAGES, SITE } from "@/content/site";
import { LANGS, useT } from "@/lib/i18n";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Navy button used across the site ("Learn More", "Contact Us"…). */
export const btn =
  "inline-flex h-[38px] min-w-[192px] items-center justify-center rounded-[7px] bg-navy px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** A photo, or a navy panel while the school has not supplied the picture yet. */
export function Photo({ src, alt, className, overlay }: { src?: string; alt: string; className?: string; overlay?: string }) {
  return (
    <div className={cx(!(className ?? "").split(" ").includes("absolute") && "relative", "overflow-hidden bg-gradient-to-br from-navy to-brand", className)} role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />}
      {overlay && <div className="absolute inset-0" style={{ background: overlay }} />}
    </div>
  );
}

export function Logo({ size = 80 }: { size?: number }) {
  return IMAGES.logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={IMAGES.logo} alt={SITE.name} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-full bg-white font-bold text-navy" style={{ width: size, height: size, fontSize: size * 0.32 }} aria-label={SITE.name}>
      LP
    </span>
  );
}

function useNav() {
  const { t } = useT();
  return [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/academics", label: t.nav.academics },
    { href: "/admissions", label: t.nav.admissions },
    { href: "/staff", label: t.nav.staff },
    { href: "/news", label: t.nav.news },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact", label: t.nav.contact },
  ];
}

function LangSwitch() {
  const { lang, setLang, t } = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.common.language}
        className="flex h-[34px] items-center gap-1.5 rounded-[10px] bg-white/15 px-2.5 text-sm font-semibold uppercase text-white backdrop-blur hover:bg-white/25"
      >
        <Globe className="size-4" /> {lang} <ChevronDown className={cx("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 z-30 mt-1 w-40 overflow-hidden rounded-[10px] bg-white py-1 shadow-lg">
          {LANGS.map((l) => (
            <li key={l.code} role="option" aria-selected={l.code === lang}>
              <button
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={cx("block w-full px-3 py-2 text-left text-sm hover:bg-navy/10", l.code === lang ? "font-bold text-navy" : "text-black")}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Sits on top of the hero / page banner, as in the design. */
export function Header() {
  const { t } = useT();
  const nav = useNav();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 pt-5">
        <Link href="/" aria-label={SITE.name}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-x-6 xl:flex 2xl:gap-x-10">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={active(n.href) ? "page" : undefined}
              className={cx("text-[21px] font-semibold transition-colors hover:text-gold", active(n.href) ? "text-gold" : "text-white")}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 xl:ml-0">
          <LangSwitch />
          <a href={SITE.misUrl} className="hidden h-[34px] items-center rounded-[5px] bg-navy px-4 text-lg font-bold text-white ring-1 ring-white/25 transition-colors hover:bg-brand sm:inline-flex">
            {t.nav.mis}
          </a>
          <button className="rounded-md bg-white/15 p-2 text-white backdrop-blur xl:hidden" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 bg-navy xl:hidden">
          <div className="flex items-center justify-between px-5 pt-5">
            <Logo size={56} />
            <button className="rounded-md p-2 text-white hover:bg-white/10" aria-label={t.common.close} onClick={() => setOpen(false)}>
              <X className="size-7" />
            </button>
          </div>
          <nav aria-label="Main" className="mt-6 flex flex-col px-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={cx("border-b border-white/15 py-4 text-xl font-semibold", active(n.href) ? "text-gold" : "text-white")}>
                {n.label}
              </Link>
            ))}
            <a href={SITE.misUrl} className="mt-6 inline-flex h-11 items-center justify-center rounded-[5px] bg-white text-lg font-bold text-navy">
              {t.nav.mis}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/** Photo strip with the page title, at the top of every inner page. */
export function Banner({ title, subtitle, image }: { title: string; subtitle?: string; image?: string }) {
  return (
    <section className="relative h-[261px]">
      <Photo src={image ?? IMAGES.banner} alt="" className="absolute inset-0" overlay="linear-gradient(90deg, #081537 36%, rgba(8,21,55,0.5) 50%, rgba(102,102,102,0) 100%)" />
      <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-4 sm:px-7">
        <h1 className="break-words text-[30px] font-semibold leading-9 text-white sm:text-[45px] sm:leading-[54px]">{title}</h1>
        {subtitle && <p className="mt-2 text-[15px] font-medium text-white">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionTitle({ children, line }: { children: ReactNode; line?: boolean }) {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-[30px] font-bold leading-9 text-navy">{children}</h2>
      {line && <span className="mx-auto mt-3 block h-px w-full max-w-[467px] bg-navy/30" />}
    </div>
  );
}

export function Footer() {
  const { t } = useT();
  const nav = useNav();
  const pathname = usePathname();
  const links = nav.map((n) => (n.href === "/about" ? { ...n, label: t.footer.aboutUs } : n.href === "/news" ? { ...n, label: t.footer.newsLink } : n));
  const heading = "mb-4 text-xl font-semibold text-white/60";
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <p className="text-[25px] font-semibold">{SITE.name}</p>
          </div>
          <p className="mt-5 max-w-[341px] text-[15px] font-medium text-white/60">{t.footer.tagline}</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="mt-8 flex items-center gap-2 text-[15px] font-medium text-white/60 hover:text-gold">
            <span className="grid size-[33px] place-items-center rounded-full border-2 border-white/70">
              <ArrowUp className="size-4 text-white" />
            </span>
            {t.common.top}
          </button>
        </div>
        <div>
          <h2 className={heading}>{t.footer.quick}</h2>
          <ul className="space-y-2 text-[15px] font-medium">
            {links.map((n) => {
              const on = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <li key={n.href}>
                  <Link href={n.href} className={cx("hover:text-gold", on && "text-gold")}>
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t.footer.stay}</h2>
          <p className="max-w-[265px] text-[15px] font-medium">{t.footer.stayText}</p>
          <Link href="/news" className="mt-5 inline-flex h-[26px] items-center rounded-[20px] bg-white/20 px-6 text-[15px] font-medium hover:bg-white/30">
            {t.footer.latest}
          </Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 flex h-10 w-full max-w-[281px] items-center gap-4 bg-white/20 px-6 text-[15px] font-medium hover:bg-white/30">
            <span className="grid size-[30px] place-items-center rounded-full bg-[#1FAF38]">
              <MessageCircle className="size-4" />
            </span>
            {t.footer.whatsapp}
          </a>
        </div>
        <div>
          <h2 className={heading}>{t.footer.touch}</h2>
          <ul className="space-y-3 text-[15px] font-medium">
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-gold" /> {t.footer.city}
            </li>
            <li>
              <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="ml-6 inline-flex h-[29px] items-center rounded-[7px] bg-white px-9 font-bold text-navy hover:bg-gold">
                {t.footer.map}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-gold" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-gold" />
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-gold" /> {t.footer.hours}
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white px-5 py-4 text-center text-[15px] font-medium text-white/60">{t.footer.rights}</p>
    </footer>
  );
}

/** Centered dialog: closes on Escape, on the backdrop, and with the close button. */
export function Modal({ label, onClose, children, dark, className }: { label: string; onClose: () => void; children: ReactNode; dark?: boolean; className?: string }) {
  const { t } = useT();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 p-4 sm:py-10" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={label} className={cx("relative w-full rounded-[10px] shadow-xl", dark ? "bg-black text-white" : "bg-white", className)}>
        <button onClick={onClose} aria-label={t.common.close} className={cx("absolute right-3 top-3 z-10 rounded-full p-1.5", dark ? "text-white hover:bg-white/15" : "text-navy hover:bg-navy/10")}>
          <X className="size-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

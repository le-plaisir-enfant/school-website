import { ArrowUp, ChevronDown, Clock, Globe, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { LANGS, SOCIAL_KEYS, useT } from "@/lib/i18n";


export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Navy button used across the site ("Learn More", "Contact Us"…). */
export const btn =
  "inline-flex h-[38px] min-w-[192px] items-center justify-center rounded-[7px] bg-navy px-6 text-[15px] font-medium text-white transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** A photo, or a navy panel while the school has not supplied the picture yet. */
export function Photo({ src, alt, className, overlay }: { src?: string; alt: string; className?: string; overlay?: string }) {
  return (
    <div className={cx(!(className ?? "").split(" ").includes("absolute") && "relative", "overflow-hidden bg-gradient-to-br from-navy to-brand", className)} role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
      {src && <img src={src} alt={alt} className="absolute inset-0 size-full object-cover" />}
      {overlay && <div className="absolute inset-0" style={{ background: overlay }} />}
    </div>
  );
}

export function Logo({ size = 80 }: { size?: number }) {
  const { site: SITE, images: IMAGES } = useT();
  return IMAGES.logo ? (
    <img src={IMAGES.logo} alt={SITE.name} width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-full bg-white font-bold text-navy" style={{ width: size, height: size, fontSize: size * 0.32 }} aria-label={SITE.name}>
      LP
    </span>
  );
}

interface NavItem {
  href: string;
  label: string;
  /** Pages under this one, shown as a small menu. */
  children?: { href: string; label: string }[];
}

function useNav(): NavItem[] {
  const { t } = useT();
  return [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/academics", label: t.nav.academics },
    {
      href: "/admissions",
      label: t.nav.admissions,
      children: [
        { href: "/admissions", label: t.nav.admission },
        { href: "/admissions/fees", label: t.nav.fees },
      ],
    },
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
  const { t, site: SITE } = useT();
  const nav = useNav();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 pt-5">
        <Link to="/" aria-label={SITE.name}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-x-8 lg:flex">
          {nav.map((n) =>
            n.children ? (
              <div key={n.href} className="group relative">
                <Link
                  to={n.href}
                  aria-haspopup="menu"
                  aria-current={active(n.href) ? "page" : undefined}
                  className={cx("flex items-center gap-1 text-[21px] font-semibold transition-colors hover:text-gold", active(n.href) ? "text-gold" : "text-white")}
                >
                  {n.label} <ChevronDown className="size-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
                </Link>
                {/* The padding keeps the menu open while the pointer travels from the link to it. */}
                <div className="invisible absolute left-1/2 top-full z-30 -translate-x-1/2 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul role="menu" className="w-52 overflow-hidden rounded-[10px] bg-white py-1 shadow-lg">
                    {n.children.map((c) => (
                      <li key={c.href} role="none">
                        <Link role="menuitem" to={c.href} className={cx("block px-4 py-2.5 text-[15px] font-semibold hover:bg-navy/10", pathname === c.href ? "text-brand" : "text-navy")}>
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={n.href}
                to={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={cx("text-[21px] font-semibold transition-colors hover:text-gold", active(n.href) ? "text-gold" : "text-white")}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <LangSwitch />
          <button className="rounded-md bg-white/15 p-2 text-white backdrop-blur lg:hidden" aria-label={t.nav.menu} aria-expanded={open} onClick={() => setOpen(true)}>
            <Menu className="size-6" />
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 z-40 bg-navy lg:hidden">
          <div className="flex items-center justify-between px-5 pt-5">
            <Logo size={56} />
            <button className="rounded-md p-2 text-white hover:bg-white/10" aria-label={t.common.close} onClick={() => setOpen(false)}>
              <X className="size-7" />
            </button>
          </div>
          <nav aria-label="Main" className="mt-6 flex flex-col px-6">
            {nav.map((n) => (
              <div key={n.href} className="border-b border-white/15">
                <Link to={n.href} onClick={() => setOpen(false)} className={cx("block py-4 text-xl font-semibold", active(n.href) ? "text-gold" : "text-white")}>
                  {n.label}
                </Link>
                {n.children && (
                  <div className="-mt-1 flex flex-col pb-3 pl-4">
                    {n.children.map((c) => (
                      <Link key={c.href} to={c.href} onClick={() => setOpen(false)} className={cx("py-2 text-[17px] font-medium", pathname === c.href ? "text-gold" : "text-white/80")}>
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

/** Photo strip with the page title, at the top of every inner page. */
export function Banner({ title, subtitle, image }: { title: string; subtitle?: string; image?: string }) {
  const { images: IMAGES } = useT();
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

/** Brand marks of the social networks (not in the icon set), drawn to fit a 24 × 24 box. */
const SOCIAL: Record<(typeof SOCIAL_KEYS)[number], { name: string; path: string }> = {
  facebook: { name: "Facebook", path: "M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.2v3h2.5V21h2.8Z" },
  instagram: {
    name: "Instagram",
    path: "M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.3c-.1-1.4-.4-2.7-1.4-3.7s-2.300-1.400-3.700-1.400C14.400 3.100 9.600 3.100 8.100 3.200c-1.400.1-2.700.4-3.700 1.400S3 6.900 3 8.300c-.1 1.500-.1 6 0 7.400.1 1.400.4 2.700 1.400 3.700s2.300 1.300 3.700 1.400c1.500.1 6.300.1 7.800 0 1.400-.1 2.700-.4 3.700-1.400s1.300-2.300 1.400-3.700c.1-1.500.1-5.900 0-7.400Zm-1.900 9a3 3 0 0 1-1.700 1.700c-1.200.5-4 .4-5.400.4s-4.200.1-5.400-.4a3 3 0 0 1-1.700-1.700c-.5-1.200-.4-4-.4-5.300s-.1-4.200.4-5.400a3 3 0 0 1 1.700-1.700c1.200-.5 4-.4 5.400-.4s4.200-.1 5.400.4a3 3 0 0 1 1.700 1.700c.5 1.200.4 4 .4 5.400s.1 4.100-.4 5.300Z",
  },
  x: { name: "X", path: "M17.200 4h2.800l-6.100 7 7.200 9.500h-5.600l-4.400-5.800-5 5.800H3.300l6.500-7.500L2.900 4h5.800l4 5.300L17.200 4Zm-1 14.800h1.500L7.900 5.600H6.200l10 13.200Z" },
  youtube: { name: "YouTube", path: "M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.300 5 12 5 12 5s-6.300 0-7.800.4a2.500 2.500 0 0 0-1.800 1.800C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.700 19 12 19 12 19s6.300 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800ZM10 15V9l5.200 3-5.200 3Z" },
  tiktok: { name: "TikTok", path: "M16.600 3c.3 2.100 1.500 3.400 3.400 3.500v2.800a6.300 6.300 0 0 1-3.400-1v6.300c0 3.200-2.200 5.400-5.300 5.400a5.200 5.200 0 0 1-5.300-5.300c0-3.200 2.600-5.600 6-5.200v2.900c-1.600-.3-3 .6-3 2.300 0 1.400 1 2.400 2.300 2.400 1.500 0 2.400-1 2.400-2.700V3h2.900Z" },
};

export function Footer() {
  const { t, site: SITE } = useT();
  const nav = useNav();
  const { pathname } = useLocation();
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
                  <Link to={n.href} className={cx("hover:text-gold", on && "text-gold")}>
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
          <Link to="/news" className="mt-5 inline-flex h-[26px] items-center rounded-[20px] bg-white/20 px-6 text-[15px] font-medium hover:bg-white/30">
            {t.footer.latest}
          </Link>
          <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 flex h-10 w-full max-w-[281px] items-center gap-4 bg-white/20 px-6 text-[15px] font-medium hover:bg-white/30">
            <span className="grid size-[30px] place-items-center rounded-full bg-[#1FAF38]">
              <MessageCircle className="size-4" />
            </span>
            {t.footer.whatsapp}
          </a>
          {SOCIAL_KEYS.some((k) => SITE[k]) && (
            <div className="mt-6">
              <h3 className="mb-3 text-[15px] font-semibold text-white/60">{t.footer.follow}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {SOCIAL_KEYS.filter((k) => SITE[k]).map((k) => (
                  <li key={k}>
                    <a
                      href={SITE[k]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={SOCIAL[k].name}
                      title={SOCIAL[k].name}
                      className="grid size-10 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
                        <path d={SOCIAL[k].path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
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

import { Baby, BookOpen, Shapes } from "lucide-react";
import { Link } from "react-router-dom";
import { Fragment, useEffect, useState } from "react";
import { NewsItem } from "@/components/news-item";
import { Photo, SectionTitle, btn, cx } from "@/components/site";
import { useT } from "@/lib/i18n";

const ICONS = [Baby, Shapes, BookOpen];

function Hero() {
  const { t, site: SITE, images: IMAGES } = useT();
  const [slide, setSlide] = useState(0);
  const count = IMAGES.hero.length;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setSlide((s) => (s + 1) % count), 6000);
    return () => clearInterval(id);
  }, [count]);

  return (
    <section className="relative min-h-[640px] lg:h-[710px]">
      {IMAGES.hero.map((src, i) => (
        <Photo key={i} src={src} alt="" overlay="rgba(0,0,0,0.5)" className={cx("absolute inset-0 transition-opacity duration-700", i === slide ? "opacity-100" : "opacity-0")} />
      ))}
      <div className="relative mx-auto flex h-full min-h-[640px] max-w-[1440px] flex-col justify-center px-5 pb-16 pt-36">
        <h1 className="text-[40px] font-bold leading-tight text-white sm:text-[55px] sm:leading-[67px]">
          {t.home.welcome}
          <span className="mt-2 block text-gold sm:mt-8">{SITE.name}</span>
        </h1>
        <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 text-xl font-medium text-white sm:text-2xl">
          {t.home.levels.map((level, i) => (
            <Fragment key={level}>
              {i > 0 && <span className="size-2 rounded-full bg-gold" aria-hidden />}
              <span>{level}</span>
            </Fragment>
          ))}
        </p>
        <div className="mt-12 flex flex-wrap gap-5 sm:gap-10">
          <Link to="/about" className="inline-flex h-14 w-[244px] items-center justify-center rounded-[30px] bg-gold text-2xl font-medium text-navy transition-colors hover:bg-white">
            {t.home.explore}
          </Link>
          <Link to="/admissions" className="inline-flex h-14 w-[244px] items-center justify-center rounded-[30px] border border-white bg-white/20 text-2xl font-medium text-white transition-colors hover:bg-white/35">
            {t.nav.admissions}
          </Link>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2.5" role="tablist" aria-label="Slides">
        {IMAGES.hero.map((_, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === slide}
            aria-label={`Slide ${i + 1}`}
            onClick={() => setSlide(i)}
            className={cx("h-1.5 rounded-full transition-all", i === slide ? "w-[26px] bg-gold" : "w-3 bg-white/40 hover:bg-white/70")}
          />
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const { t, images: IMAGES } = useT();
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1440px] px-5 py-16">
        <div className={cx("mx-auto grid gap-8 sm:grid-cols-3", t.home.programs.length > 3 ? "max-w-[1100px] lg:grid-cols-4" : "max-w-[820px]")}>
          {t.home.programs.map((p, i) => {
            const Icon = ICONS[i] ?? BookOpen;
            return (
              <article key={p.title} className="flex flex-col items-center rounded-[20px] bg-white px-4 pb-4 pt-6 text-center shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
                <Icon className="size-12 text-navy" strokeWidth={1.5} />
                <h2 className="mt-3 text-[28px] font-semibold leading-9 text-navy">{p.title}</h2>
                <p className="mt-5 font-semibold">{p.ages}</p>
                <p className="mt-3 font-semibold">{p.text}</p>
                <Link to="/academics" className="mt-4 inline-flex h-6 items-center rounded-[10px] bg-navy px-3 text-xs font-semibold text-white hover:bg-brand">
                  {t.common.viewDetails}
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-[300px_1fr]">
          <Photo src={IMAGES.about} alt={t.home.aboutTitle} className="h-[272px] w-full" />
          <div className="flex flex-col items-start">
            <h2 className="text-[30px] font-bold leading-9 text-navy">{t.home.aboutTitle}</h2>
            <p className="mt-6 max-w-[586px] font-medium">{t.home.aboutText}</p>
            <Link to="/about" className={cx(btn, "mt-6")}>
              {t.common.learnMore}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy py-8 text-white">
        <div className="mx-auto grid max-w-[900px] gap-8 px-5 text-center sm:grid-cols-3">
          {t.home.stats.map((s) => (
            <div key={s.small}>
              <p className="text-[40px] font-bold leading-[48px]">{s.big}</p>
              <p className="text-[30px] font-semibold leading-9 text-white/70">{s.small}</p>
              <p className="mx-auto mt-6 max-w-[170px] font-medium">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-10">
        <SectionTitle line>{t.home.newsTitle}</SectionTitle>
        <div className="space-y-12">
          {t.news.noticeItems.map((n, i) => (
            <NewsItem key={n.title} image={n.image ?? IMAGES.news[i]} title={n.title} date={n.date} text={n.short}>
              <Link to="/news" className={btn}>
                {t.common.learnMore}
              </Link>
            </NewsItem>
          ))}
        </div>
      </section>
    </>
  );
}

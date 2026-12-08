"use client";

import { useState } from "react";
import { NewsItem } from "@/components/news-item";
import { Banner, cx } from "@/components/site";
import { IMAGES } from "@/content/site";
import { useT } from "@/lib/i18n";

export default function NewsPage() {
  const { t } = useT();
  const n = t.news;
  const [tab, setTab] = useState<"notices" | "news">("notices");
  const tabs = [
    ["notices", n.notices],
    ["news", n.news],
  ] as const;

  return (
    <>
      <Banner title={n.title} subtitle={n.subtitle} />
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-[67px]">
        <div role="tablist" className="flex max-w-[680px] flex-wrap gap-6 sm:justify-between sm:pl-[60px]">
          {tabs.map(([id, text]) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={cx("h-[41px] w-[242px] text-[23px] font-semibold shadow-[4px_4px_4px_rgba(0,0,0,0.25)] transition-colors", tab === id ? "bg-navy text-white" : "bg-white text-navy hover:bg-navy/10")}
            >
              {text}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="mt-20 space-y-12">
          {tab === "notices"
            ? n.noticeItems.map((item, i) => (
                <NewsItem key={item.title} image={IMAGES.news[i]} title={item.title} text={item.text}>
                  <div className="w-[220px] space-y-2.5 bg-white px-7 py-2.5 font-medium text-navy shadow-[4px_4px_4px_#081537]">
                    <p>{item.date}</p>
                    <p>{n.place}</p>
                    <p>{item.time}</p>
                  </div>
                </NewsItem>
              ))
            : n.newsItems.map((item, i) => <NewsItem key={item.title} image={IMAGES.news[i + 2]} title={item.title} text={item.text} />)}
        </div>
      </div>
    </>
  );
}

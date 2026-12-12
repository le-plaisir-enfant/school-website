import { Check } from "lucide-react";
import { useState } from "react";
import { Banner, Photo, cx } from "@/components/site";
import { useT } from "@/lib/i18n";

function Tick() {
  return (
    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-navy shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <Check className="size-3 text-white" strokeWidth={3} />
    </span>
  );
}

export default function AcademicsPage() {
  const { t, images: IMAGES } = useT();
  const a = t.academics;
  const [tab, setTab] = useState(0);
  const index = tab < a.tabs.length ? tab : 0;
  const current = a.tabs[index];
  // Programs edited in the MIS bring their own groups of points; the built-in ones use the lists below.
  const sections =
    current.sections ??
    (index === a.tabs.length - 1
      ? [
          { heading: a.core, items: a.coreList.map((title) => ({ title, text: "" })) },
          { heading: a.nonCore, items: a.nonCoreList.map((title) => ({ title, text: "" })) },
        ]
      : [{ heading: a.programsHeading, items: current.items }]);

  return (
    <>
      <Banner title={a.title} subtitle={a.subtitle} image={IMAGES.academics} />
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-16">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,757px)_1fr]">
          <section className="min-w-0">
            <div role="tablist" className="flex flex-wrap gap-4 sm:gap-14">
              {a.tabs.map((p, i) => (
                <button
                  key={p.tab}
                  role="tab"
                  aria-selected={i === index}
                  onClick={() => setTab(i)}
                  className={cx(
                    "h-11 min-w-[202px] rounded-[20px] px-4 text-[21px] font-semibold shadow-[4px_4px_6px_2px_rgba(0,0,0,0.25)] transition-colors",
                    i === index ? "bg-navy text-white" : "border border-navy/30 bg-white text-navy hover:bg-navy/10",
                  )}
                >
                  {p.tab}
                </button>
              ))}
            </div>

            <h2 className="mt-16 text-[23px] font-semibold leading-7 text-navy">{current.heading}</h2>
            {current.intro && <p className={cx("mt-7 max-w-[662px] whitespace-pre-line", current.intro.startsWith("[") && "text-muted")}>{current.intro}</p>}

            <div role="tabpanel" className={cx("mt-6 rounded-[10px] bg-white px-6 py-9 shadow-[4px_0_4px_rgba(0,0,0,0.25)] sm:px-14", !sections.length && "hidden")}>
              {sections.map((section, n) =>
                section.items.some((item) => item.text) ? (
                  <div key={n} className="mb-12 last:mb-0">
                    <h3 className="border-b border-black/15 pb-3 text-center font-medium">{section.heading}</h3>
                    <ul className="mt-12 space-y-10">
                      {section.items.map((item) => (
                        <li key={item.title} className="flex gap-5">
                          <Tick />
                          <div>
                            <p className="text-lg leading-6 sm:text-xl">{item.title}</p>
                            {item.text && <p className="mt-2 max-w-[300px] text-[13px] leading-4 text-muted">{item.text}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div key={n} className="mb-8 last:mb-0">
                    <h3 className="mb-4 text-center font-medium">{section.heading}</h3>
                    <ul className="border-t border-black/15">
                      {section.items.map((item) => (
                        <li key={item.title} className="flex items-center gap-4 border-b border-black/15 py-4 text-lg text-navy sm:gap-8 sm:text-xl">
                          <Tick /> {item.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              )}
            </div>
          </section>
          <Photo
            src={IMAGES.academics}
            alt={a.title}
            className="hidden min-h-[601px] rounded-[10px] lg:mt-[218px] lg:block"
            overlay="linear-gradient(180deg, rgba(8,21,55,0.5) 0%, rgba(8,21,55,0.25) 50%, rgba(102,102,102,0) 100%)"
          />
        </div>

        <section className="mt-20 text-center">
          <h2 className="text-[23px] font-semibold leading-7 text-navy">{a.activities}</h2>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-16 gap-y-5">
            {a.activityList.map((x) => (
              <li key={x} className="bg-navy px-6 py-1.5 text-xl font-medium text-white">
                {x}
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto mt-16 max-w-[477px] text-center">
          <h2 className="text-[23px] font-semibold leading-7 text-navy">{a.approach}</h2>
          <p className="mt-9 text-left">{a.approachText}</p>
        </section>
      </div>
    </>
  );
}

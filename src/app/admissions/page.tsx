"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ApplicationForm } from "@/components/application-form";
import { Banner, Photo, cx } from "@/components/site";
import { IMAGES } from "@/content/site";
import { useT } from "@/lib/i18n";

const wideBtn = "inline-flex h-[38px] w-[275px] items-center justify-center bg-navy text-[15px] font-bold text-white transition-colors hover:bg-brand";

export default function AdmissionsPage() {
  const { t } = useT();
  const a = t.admissions;
  const [step, setStep] = useState(0);
  const [applying, setApplying] = useState(false);
  const isDates = step === a.steps.length - 1;

  return (
    <>
      <Banner title={a.title} subtitle={a.subtitle} image={IMAGES.admissions} />
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-7">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,631px)]">
          <section>
            <div role="tablist" className="flex flex-wrap gap-x-10 gap-y-4">
              {a.steps.map((s, i) => (
                <button key={s.tab} role="tab" aria-selected={i === step} onClick={() => setStep(i)} className="flex items-center gap-5 text-[17px] font-semibold">
                  <span className={cx("grid size-5 place-items-center rounded-full text-[15px] shadow-[0_4px_4px_rgba(0,0,0,0.25)]", i === step ? "bg-navy text-white" : "bg-white text-navy")}>{i + 1}</span>
                  <span className={i === step ? "text-navy" : "text-black hover:text-brand"}>{s.tab}</span>
                </button>
              ))}
            </div>

            <div role="tabpanel" className="mt-10 max-w-[660px] rounded-[10px] bg-white px-6 py-9 shadow-[0_4px_4px_rgba(0,0,0,0.25)] sm:ml-8 sm:px-[90px]">
              <h2 className="border-b border-navy/30 pb-2 text-center text-[23px] font-semibold leading-7 text-navy">{a.steps[step].tab}</h2>
              <ul className="mt-12 space-y-8">
                {isDates
                  ? a.dates.map((d) => (
                      <li key={d.label} className="flex gap-4">
                        <Tick />
                        <div className="font-medium">
                          <p>{d.label}</p>
                          <p className="mt-2 pl-3 text-[13px] text-muted">{d.date}</p>
                        </div>
                      </li>
                    ))
                  : a.steps[step].items.map((item) => (
                      <li key={item} className="flex items-center gap-6 font-medium">
                        <Tick /> {item}
                      </li>
                    ))}
              </ul>
            </div>
            <div className="mt-7 flex max-w-[660px] justify-center gap-2 sm:ml-8" aria-hidden>
              {a.steps.map((s, i) => (
                <span key={s.tab} className={cx("h-1.5 rounded-full bg-gradient-to-r from-navy to-brand", i === step ? "w-[26px]" : "w-3")} />
              ))}
            </div>
          </section>

          <div className="flex flex-col items-center gap-5">
            <Photo src={IMAGES.admissions} alt={a.title} className="h-[405px] w-full" />
            <button onClick={() => setApplying(true)} className={wideBtn}>
              {a.start}
            </button>
          </div>
        </div>

        <section className="mt-16 flex flex-col items-center">
          <h2 className="w-full max-w-[367px] border-b border-navy/30 pb-3 text-center text-[23px] font-semibold leading-7">{a.help}</h2>
          <Link href="/contact" className={cx(wideBtn, "mt-6")}>
            {a.contact}
          </Link>
        </section>
      </div>
      {applying && <ApplicationForm onClose={() => setApplying(false)} />}
    </>
  );
}

function Tick() {
  return (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-navy shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
      <Check className="size-3 text-white" strokeWidth={3} />
    </span>
  );
}

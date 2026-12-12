import { Check, Download, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ApplicationForm } from "@/components/application-form";
import { Banner, Photo, cx } from "@/components/site";
import { FEES_IMAGE, FEES_PDF } from "@/content/site";
import { useT } from "@/lib/i18n";

const wideBtn = "inline-flex h-[38px] w-[275px] items-center justify-center bg-navy text-[15px] font-bold text-white transition-colors hover:bg-brand";

/** The school's payment structure, shown as the PDF itself with buttons to open or download it. */
function Fees() {
  const { t } = useT();
  const f = t.admissions.fees;
  const action = "inline-flex h-[38px] items-center justify-center gap-2 px-5 text-[15px] font-bold transition-colors";
  return (
    <section className="mx-auto max-w-[920px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[520px]">
          <h2 className="text-[26px] font-bold leading-8 text-navy">{f.title}</h2>
          <p className="mt-2 text-[15px] font-medium text-muted">{f.text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={FEES_PDF} target="_blank" rel="noopener noreferrer" className={cx(action, "border border-navy text-navy hover:bg-navy/10")}>
            <ExternalLink className="size-4" /> {f.open}
          </a>
          <a href={FEES_PDF} download="Fee structure 2026-2027 - Ecole Le Plaisir d'Enfant.pdf" className={cx(action, "bg-navy text-white hover:bg-brand")}>
            <Download className="size-4" /> {f.download}
          </a>
        </div>
      </div>
      <div className="relative mt-7 overflow-hidden rounded-[10px] bg-[#525659] shadow-[0_4px_14px_rgba(0,0,0,0.25)] md:h-[86vh] md:min-h-[680px]">
        {/* The same page as a picture: what phones and tablets show (they cannot display a PDF inside a page),
            and what stays visible on a computer whose browser has no PDF viewer. */}
        <a href={FEES_PDF} target="_blank" rel="noopener noreferrer" className="block md:absolute md:inset-0 md:overflow-y-auto md:py-4">
          <img src={FEES_IMAGE} alt={f.alt} className="mx-auto w-full max-w-[794px] bg-white" />
        </a>
        <iframe src={`${FEES_PDF}#view=FitH`} title={f.alt} className="absolute inset-0 hidden size-full md:block" />
      </div>
    </section>
  );
}

export default function AdmissionsPage({ view = "apply" }: { view?: "apply" | "fees" }) {
  const { t, images: IMAGES } = useT();
  const a = t.admissions;
  const [step, setStep] = useState(0);
  const [applying, setApplying] = useState(false);
  const isDates = step === a.steps.length - 1;

  return (
    <>
      <Banner title={a.title} subtitle={a.subtitle} image={IMAGES.admissions} />
      <div className="mx-auto max-w-[1440px] px-5 pb-14 pt-10 sm:px-7">
        <nav aria-label={a.title} className="mb-10 flex flex-wrap gap-4">
          {(
            [
              ["apply", "/admissions", a.tabs.apply],
              ["fees", "/admissions/fees", a.tabs.fees],
            ] as const
          ).map(([id, href, text]) => (
            <Link
              key={id}
              to={href}
              aria-current={view === id ? "page" : undefined}
              className={cx("grid h-[41px] min-w-[200px] place-items-center px-6 text-[19px] font-semibold shadow-[4px_4px_4px_rgba(0,0,0,0.25)] transition-colors", view === id ? "bg-navy text-white" : "bg-white text-navy hover:bg-navy/10")}
            >
              {text}
            </Link>
          ))}
        </nav>
        {view === "fees" && <Fees />}
        <div className={cx("gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,631px)]", view === "fees" ? "hidden" : "grid")}>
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
          <Link to="/contact" className={cx(wideBtn, "mt-6")}>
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

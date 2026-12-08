import { CheckCircle2, FileText } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useT } from "@/lib/i18n";
import { Modal, cx } from "./site";

/** Stored values stay in English so the MIS sees the same wording in every language. */
/** Empty in development (Vite proxies /api); set VITE_API_URL to the MIS backend address for production. */
const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

const LEVELS = ["Baby Care", "Nursery School", "Primary School"];
const RELATIONS = ["Mother", "Father", "Sibling", "Aunt", "Uncle", "Grandparent"];

const EMPTY = { childName: "", dob: "", gender: "", nationality: "", school: "", level: "", parentName: "", relationship: "", phone: "", email: "", address: "" };
type Values = typeof EMPTY;

const input = "h-[33px] w-full rounded-[50px] border border-black/20 bg-white px-4 text-xs font-medium placeholder:text-black/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
const area = "w-full border border-black/20 bg-white px-3 py-2 text-xs font-medium focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
const navBtn = "h-8 w-[98px] bg-navy text-[15px] font-semibold text-white transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:bg-[#999999] disabled:text-black";

function Label({ text, required, children }: { text: string; required?: boolean; children: ReactNode }) {
  return (
    <label className="mb-4 block">
      <span className="mb-2 block text-xs font-semibold text-navy">
        {text}
        {required && <span className="text-[#C90909]"> *</span>}
      </span>
      {children}
    </label>
  );
}

function Choices({ legend, required, options, labels, value, onChange, columns }: { legend: string; required?: boolean; options: string[]; labels: string[]; value: string; onChange: (v: string) => void; columns?: boolean }) {
  return (
    <fieldset className="mb-4">
      <legend className="mb-2 text-xs font-semibold text-navy">
        {legend}
        {required && <span className="text-[#C90909]"> *</span>}
      </legend>
      <div className={cx("gap-x-6 gap-y-2 pl-3", columns ? "grid grid-cols-2 sm:grid-cols-3" : "flex flex-col")}>
        {options.map((o, i) => (
          <label key={o} className="flex items-center gap-2 text-xs font-medium">
            <input type="radio" name={legend} className="size-3 accent-navy" checked={value === o} onChange={() => onChange(o)} />
            {labels[i]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function ApplicationForm({ onClose }: { onClose: () => void }) {
  const { t } = useT();
  const a = t.apply;
  const [step, setStep] = useState(0);
  const [v, setV] = useState<Values>(EMPTY);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (key: keyof Values) => (value: string) => {
    setError("");
    setV((s) => ({ ...s, [key]: value }));
  };

  const nameParts = v.childName.trim().split(/\s+/);
  const stepValid = [
    nameParts.length >= 2 && !!v.dob && !!v.level,
    !!v.parentName.trim() && !!v.relationship && v.phone.replace(/\D/g, "").length >= 9 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) && !!v.address.trim(),
    true,
  ];

  function next() {
    if (!stepValid[step]) return setError(a.required);
    setError("");
    setStep(step + 1);
  }

  async function submit() {
    if (!confirmed) return setError(a.confirmFirst);
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childFirstName: nameParts[0],
          childLastName: nameParts.slice(1).join(" "),
          dateOfBirth: v.dob,
          gender: v.gender,
          nationality: v.nationality.trim(),
          levelApplied: v.level,
          guardianName: v.parentName.trim(),
          relationship: v.relationship,
          guardianPhone: v.phone.trim(),
          guardianEmail: v.email.trim(),
          address: v.address.trim(),
          message: v.school.trim() ? `Current school: ${v.school.trim()}` : "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStep(4);
    } catch {
      setError(a.failed);
    } finally {
      setBusy(false);
    }
  }

  if (step === 4)
    return (
      <Modal label={a.doneTitle} onClose={onClose} className="max-w-[443px] !bg-gradient-to-b from-navy to-brand text-white">
        <div className="flex min-h-[560px] flex-col items-center justify-center px-8 py-12 text-center">
          <CheckCircle2 className="size-36" strokeWidth={1} />
          <h2 className="mt-8 text-[17px] font-semibold">{a.doneTitle}</h2>
          <p className="mt-6 max-w-[311px] text-xs leading-[15px]">{a.doneText}</p>
          <p className="mt-8 text-xs font-semibold">{a.thanks}</p>
          <button onClick={onClose} className="mt-12 self-end text-[17px] font-semibold hover:text-gold">
            {a.exit}
          </button>
        </div>
      </Modal>
    );

  const levelLabel = t.home.levels[LEVELS.indexOf(v.level)] ?? "";
  const review: [string, [string, string][]][] = [
    [a.childInfo, [[a.childName, v.childName], [a.dob, v.dob], [a.level, levelLabel]]],
    [a.parentInfo, [[a.parentName, v.parentName], [a.phone, v.phone], [a.email, v.email]]],
  ];

  return (
    <Modal label={a.title} onClose={onClose} className="max-w-[443px]">
      <form
        noValidate
        className="px-9 pb-6 pt-11"
        onSubmit={(e) => {
          e.preventDefault();
          if (step === 3) void submit();
          else next();
        }}
      >
        {step === 0 && (
          <>
            <h2 className="text-center text-[15px] font-bold text-navy">{a.title}</h2>
            <p className="mt-2 text-center text-xs font-semibold text-black/60">{a.hint}</p>
            <p className="mb-6 mt-8 text-center text-xs font-semibold text-navy">{a.personal}</p>
            <Label text={a.childName} required>
              <input className={input} value={v.childName} onChange={(e) => set("childName")(e.target.value)} placeholder={a.childNameHint} autoComplete="off" autoFocus />
            </Label>
            <Label text={a.dob} required>
              <input className={input} type="date" max={new Date().toISOString().slice(0, 10)} value={v.dob} onChange={(e) => set("dob")(e.target.value)} />
            </Label>
            <Choices legend={a.gender} options={["F", "M"]} labels={[a.female, a.male]} value={v.gender} onChange={set("gender")} />
            <Label text={a.nationality}>
              <input className={input} value={v.nationality} onChange={(e) => set("nationality")(e.target.value)} />
            </Label>
            <Label text={a.school}>
              <input className={input} value={v.school} onChange={(e) => set("school")(e.target.value)} />
            </Label>
            <Choices legend={a.level} required options={LEVELS} labels={t.home.levels} value={v.level} onChange={set("level")} columns />
          </>
        )}

        {step === 1 && (
          <>
            <h2 className="text-center text-xs font-semibold text-navy">{a.parent}</h2>
            <p className="mb-6 mt-2 text-center text-xs font-medium text-black/60">{a.parentHint}</p>
            <Label text={a.parentName} required>
              <input className={input} value={v.parentName} onChange={(e) => set("parentName")(e.target.value)} autoComplete="name" autoFocus />
            </Label>
            <Choices legend={a.relationship} required options={RELATIONS} labels={a.relations} value={v.relationship} onChange={set("relationship")} columns />
            <Label text={a.phone} required>
              <input className={input} type="tel" inputMode="tel" placeholder="+250 7__ ___ ___" value={v.phone} onChange={(e) => set("phone")(e.target.value)} autoComplete="tel" />
            </Label>
            <Label text={a.email} required>
              <input className={input} type="email" value={v.email} onChange={(e) => set("email")(e.target.value)} autoComplete="email" />
            </Label>
            <Label text={a.address} required>
              <textarea className={cx(area, "h-16")} value={v.address} onChange={(e) => set("address")(e.target.value)} autoComplete="street-address" />
            </Label>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="mb-6 text-center text-xs font-semibold text-navy">{a.documents}</h2>
            <p className="mb-5 text-xs font-medium leading-[15px] text-black/70">{a.documentsText}</p>
            <ul className="space-y-3">
              {t.admissions.steps[2].items.map((d) => (
                <li key={d} className="flex items-center gap-3 border border-black/10 px-3 py-2.5 text-xs font-medium">
                  <FileText className="size-5 shrink-0 text-brand" /> {d}
                </li>
              ))}
            </ul>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="mb-8 text-center text-[15px] font-bold text-navy">{a.review}</h2>
            {review.map(([title, rows]) => (
              <div key={title} className="mb-6">
                <h3 className="mb-4 pl-8 text-xs font-semibold text-navy">{title}</h3>
                <dl className="space-y-3 text-xs font-medium">
                  {rows.map(([k, val]) => (
                    <div key={k} className="flex gap-2">
                      <dt className="shrink-0">{k} :</dt>
                      <dd className="min-w-0 break-words border-b border-black/40 px-1 font-semibold">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            <label className="mt-8 flex items-start gap-3 text-xs font-medium">
              <input type="checkbox" className="mt-px size-[15px] accent-navy" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
              {a.confirm}
            </label>
          </>
        )}

        {error && (
          <p role="alert" className="mt-4 bg-[#C90909]/10 px-3 py-2 text-xs font-semibold text-[#C90909]">
            {error}
          </p>
        )}
        <div className="mt-8 flex justify-end gap-4">
          <button
            type="button"
            className={navBtn}
            disabled={step === 0 || busy}
            onClick={() => {
              setError("");
              setStep(step - 1);
            }}
          >
            {a.prev}
          </button>
          <button type="submit" className={navBtn} disabled={busy}>
            {busy ? a.sending : step === 3 ? a.submit : a.next}
          </button>
        </div>
      </form>
    </Modal>
  );
}

import { CheckCircle2 } from "lucide-react";
import { type ReactNode, useState } from "react";
import { useT } from "@/lib/i18n";
import { Modal, cx } from "./site";

/* The school's registration form (SDMS, 2026-2027), section by section.
   Stored values stay in English so the MIS sees the same wording in every language. */

/** Empty in development (Vite proxies /api); set VITE_API_URL to the MIS backend address for production. */
const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/$/, "");

const LEVELS = ["Baby Care", "Nursery 1", "Nursery 2", "Nursery 3", "P1", "P2", "P3", "P4", "P5", "P6"];
const PROVINCES = ["Kigali City", "Northern", "Southern", "Eastern", "Western"];
const PERSONALITIES = ["Shy", "Dynamic", "Sociable", "Slow", "Adapts quickly"];
const REPRESENTATIVES = ["FATHER", "MOTHER", "GUARDIAN"] as const;

const EMPTY = {
  childName: "",
  gender: "",
  dob: "",
  nationality: "",
  level: "",
  disability: "",
  fatherName: "",
  fatherId: "",
  fatherPhone: "",
  fatherEmail: "",
  motherName: "",
  motherId: "",
  motherPhone: "",
  motherEmail: "",
  guardianName: "",
  province: "",
  district: "",
  sector: "",
  cell: "",
  village: "",
  previousSchool: "",
  previousSchoolSdmsCode: "",
  previousSchoolProvince: "",
  previousSchoolDistrict: "",
  previousSchoolSector: "",
  personality: "",
  chronicIllness: "",
  diet: "",
  insurance: "",
  legalRepresentative: "",
  legalRepresentativeName: "",
};
type Values = typeof EMPTY;
const STEPS = 4;

const input = "h-[36px] w-full rounded-[50px] border border-black/20 bg-white px-4 text-[13px] font-medium placeholder:text-black/40 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";
const navBtn = "h-9 min-w-[98px] bg-navy px-4 text-[15px] font-semibold text-white transition-colors hover:bg-brand disabled:cursor-not-allowed disabled:bg-[#999999] disabled:text-black";
const phoneOk = (v: string) => v.replace(/\D/g, "").length >= 9;
const emailOk = (v: string) => !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

function Label({ text, required, wide, children }: { text: string; required?: boolean; wide?: boolean; children: ReactNode }) {
  return (
    <label className={cx("block", wide && "sm:col-span-2")}>
      <span className="mb-1.5 block text-xs font-semibold text-navy">
        {text}
        {required && <span className="text-[#C90909]"> *</span>}
      </span>
      {children}
    </label>
  );
}

function Choices({ legend, required, options, labels, value, onChange }: { legend: string; required?: boolean; options: readonly string[]; labels: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 text-xs font-semibold text-navy">
        {legend}
        {required && <span className="text-[#C90909]"> *</span>}
      </legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2 pl-1">
        {options.map((o, i) => (
          <label key={o} className="flex items-center gap-2 text-[13px] font-medium">
            <input type="radio" name={legend} className="size-3.5 accent-navy" checked={value === o} onChange={() => onChange(o)} />
            {labels[i]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-6">
      <h3 className="mb-3 border-b border-navy/25 pb-1 text-xs font-bold uppercase tracking-wide text-brand">{title}</h3>
      <div className="grid gap-x-4 gap-y-3.5 sm:grid-cols-2">{children}</div>
    </section>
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
  const [done, setDone] = useState(false);
  const set = (key: keyof Values) => (value: string) => {
    setError("");
    setV((s) => ({ ...s, [key]: value }));
  };
  const text = (key: keyof Values, props: { type?: string; placeholder?: string; autoFocus?: boolean; inputMode?: "tel" | "numeric" | "email" } = {}) => (
    <input className={input} value={v[key]} onChange={(e) => set(key)(e.target.value)} {...props} />
  );
  const select = (key: keyof Values, options: string[], labels: string[] = options) => (
    <select className={input} value={v[key]} onChange={(e) => set(key)(e.target.value)}>
      <option value="">{a.choose}</option>
      {options.map((o, i) => (
        <option key={o} value={o}>
          {labels[i]}
        </option>
      ))}
    </select>
  );

  const nameParts = v.childName.trim().split(/\s+/).filter(Boolean);
  const father = !!v.fatherName.trim() && phoneOk(v.fatherPhone);
  const mother = !!v.motherName.trim() && phoneOk(v.motherPhone);
  /** What is still missing on a step, or "" when it can be left. */
  function problem(s: number): string {
    if (s === 0) return !(nameParts.length && v.gender && v.dob && v.level) ? a.required : nameParts.length < 2 ? a.fullName : "";
    if (s === 1) return !father && !mother ? a.parentRequired : emailOk(v.fatherEmail) && emailOk(v.motherEmail) ? "" : a.emailInvalid;
    if (s === 3) return !v.legalRepresentative || !v.legalRepresentativeName.trim() ? a.required : confirmed ? "" : a.confirmFirst;
    return "";
  }

  async function submit() {
    setBusy(true);
    setError("");
    // The person the school calls first: the legal representative when they left a phone number, otherwise a parent who did.
    const rep = v.legalRepresentative;
    const contact =
      rep === "FATHER" && father
        ? { name: v.fatherName, phone: v.fatherPhone, email: v.fatherEmail, relationship: "Father" }
        : rep === "MOTHER" && mother
          ? { name: v.motherName, phone: v.motherPhone, email: v.motherEmail, relationship: "Mother" }
          : rep === "GUARDIAN"
            ? { name: v.legalRepresentativeName, phone: father ? v.fatherPhone : v.motherPhone, email: "", relationship: "Guardian" }
            : father
              ? { name: v.fatherName, phone: v.fatherPhone, email: v.fatherEmail, relationship: "Father" }
              : { name: v.motherName, phone: v.motherPhone, email: v.motherEmail, relationship: "Mother" };
    const { childName, gender, dob, nationality, level, ...form } = v;
    void childName;
    try {
      const res = await fetch(`${API_URL}/api/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childFirstName: nameParts[0],
          childLastName: nameParts.slice(1).join(" "),
          dateOfBirth: dob,
          gender,
          nationality: nationality.trim(),
          levelApplied: level,
          guardianName: contact.name.trim(),
          relationship: contact.relationship,
          guardianPhone: contact.phone.trim(),
          guardianEmail: contact.email.trim(),
          address: [v.village, v.cell, v.sector, v.district, v.province].map((x) => x.trim()).filter(Boolean).join(", "),
          message: "",
          form: { ...form, guardianName: v.guardianName.trim() || (rep === "GUARDIAN" ? v.legalRepresentativeName.trim() : "") },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setDone(true);
    } catch {
      setError(a.failed);
    } finally {
      setBusy(false);
    }
  }

  if (done)
    return (
      <Modal label={a.doneTitle} onClose={onClose} className="max-w-[443px] !bg-gradient-to-b from-navy to-brand text-white">
        <div className="flex min-h-[520px] flex-col items-center justify-center px-8 py-12 text-center">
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

  const levelLabels = LEVELS.map((l) => (l === "Baby Care" ? a.babyCare : l.replace("Nursery", a.nursery)));

  return (
    <Modal label={a.title} onClose={onClose} className="max-w-[640px]">
      <form
        noValidate
        className="px-6 pb-6 pt-10 sm:px-9"
        onSubmit={(e) => {
          e.preventDefault();
          const missing = problem(step);
          if (missing) return setError(missing);
          if (step === STEPS - 1) void submit();
          else {
            setError("");
            setStep(step + 1);
          }
        }}
      >
        <h2 className="text-center text-[17px] font-bold text-navy">{a.title}</h2>
        <p className="mt-1 text-center text-xs font-semibold text-black/60">{a.hint}</p>
        <div className="mx-auto mb-6 mt-4 flex max-w-[260px] items-center gap-1.5" aria-label={`${a.step} ${step + 1} / ${STEPS}`}>
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={i} className={cx("h-1.5 flex-1 rounded-full", i <= step ? "bg-navy" : "bg-navy/15")} />
          ))}
        </div>

        {step === 0 && (
          <Section title={`1. ${a.s1}`}>
            <Label text={a.childName} required wide>
              {text("childName", { placeholder: a.childNameHint, autoFocus: true })}
            </Label>
            <Choices legend={a.gender} required options={["M", "F"]} labels={[a.male, a.female]} value={v.gender} onChange={set("gender")} />
            <Label text={a.dob} required>
              <input className={input} type="date" max={new Date().toISOString().slice(0, 10)} value={v.dob} onChange={(e) => set("dob")(e.target.value)} />
            </Label>
            <Label text={a.nationality}>{text("nationality")}</Label>
            <Label text={a.level} required>
              {select("level", LEVELS, levelLabels)}
            </Label>
            <Label text={a.disability}>{text("disability", { placeholder: a.none })}</Label>
          </Section>
        )}

        {step === 1 && (
          <Section title={`2. ${a.s2}`}>
            <Label text={a.fatherName} wide>
              {text("fatherName", { autoFocus: true })}
            </Label>
            <Label text={a.fatherId}>{text("fatherId", { inputMode: "numeric" })}</Label>
            <Label text={a.fatherPhone}>{text("fatherPhone", { type: "tel", inputMode: "tel", placeholder: "+250 7__ ___ ___" })}</Label>
            <Label text={a.fatherEmail} wide>
              {text("fatherEmail", { type: "email", inputMode: "email" })}
            </Label>
            <Label text={a.motherName} wide>
              {text("motherName")}
            </Label>
            <Label text={a.motherId}>{text("motherId", { inputMode: "numeric" })}</Label>
            <Label text={a.motherPhone}>{text("motherPhone", { type: "tel", inputMode: "tel", placeholder: "+250 7__ ___ ___" })}</Label>
            <Label text={a.motherEmail} wide>
              {text("motherEmail", { type: "email", inputMode: "email" })}
            </Label>
            <Label text={a.guardianName} wide>
              {text("guardianName", { placeholder: a.guardianHint })}
            </Label>
          </Section>
        )}

        {step === 2 && (
          <>
            <Section title={`3. ${a.s3}`}>
              <Label text={a.province}>{select("province", PROVINCES, a.provinces)}</Label>
              <Label text={a.district}>{text("district")}</Label>
              <Label text={a.sector}>{text("sector")}</Label>
              <Label text={a.cell}>{text("cell")}</Label>
              <Label text={a.village}>{text("village")}</Label>
            </Section>
            <Section title={`4. ${a.s4}`}>
              <Label text={a.schoolName}>{text("previousSchool", { placeholder: a.none })}</Label>
              <Label text={a.sdms}>{text("previousSchoolSdmsCode")}</Label>
              <Label text={a.province}>{select("previousSchoolProvince", PROVINCES, a.provinces)}</Label>
              <Label text={a.district}>{text("previousSchoolDistrict")}</Label>
              <Label text={a.sector}>{text("previousSchoolSector")}</Label>
            </Section>
          </>
        )}

        {step === 3 && (
          <>
            <Section title={`5. ${a.s5}`}>
              <Choices legend={a.personality} options={PERSONALITIES} labels={a.personalities} value={v.personality} onChange={set("personality")} />
              <Label text={a.illness} wide>
                {text("chronicIllness", { placeholder: a.none })}
              </Label>
              <Label text={a.diet}>{text("diet")}</Label>
              <Label text={a.insurance}>{text("insurance", { placeholder: "RSSB, MMI, Radiant…" })}</Label>
            </Section>
            <Section title={`6. ${a.s6}`}>
              <Choices legend={a.representative} required options={REPRESENTATIVES} labels={[a.father, a.mother, a.guardian]} value={v.legalRepresentative} onChange={set("legalRepresentative")} />
              <Label text={a.repName} required wide>
                {text("legalRepresentativeName")}
              </Label>
              <label className="flex items-start gap-3 text-[13px] font-medium sm:col-span-2">
                <input
                  type="checkbox"
                  className="mt-0.5 size-[15px] accent-navy"
                  checked={confirmed}
                  onChange={(e) => {
                    setError("");
                    setConfirmed(e.target.checked);
                  }}
                />
                {a.confirm}
              </label>
            </Section>
          </>
        )}

        {error && (
          <p role="alert" className="mt-2 bg-[#C90909]/10 px-3 py-2 text-xs font-semibold text-[#C90909]">
            {error}
          </p>
        )}
        <div className="mt-6 flex justify-end gap-4">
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
            {busy ? a.sending : step === STEPS - 1 ? a.submit : a.next}
          </button>
        </div>
      </form>
    </Modal>
  );
}

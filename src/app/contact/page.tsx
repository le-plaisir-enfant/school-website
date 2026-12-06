"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Banner } from "@/components/site";
import { SITE } from "@/content/site";
import { useT } from "@/lib/i18n";

const MAX = 5000;
const field = "w-full rounded-[20px] bg-white px-8 text-sm font-medium shadow-[4px_0_4px_rgba(0,0,0,0.25),inset_4px_0_4px_rgba(0,0,0,0.25)] placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/40";

export default function ContactPage() {
  const { t } = useT();
  const c = t.contact;
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // There is no enquiry inbox on the server yet, so the form hands the
  // message to the visitor's own email app, addressed to the school.
  function send(e: FormEvent) {
    e.preventDefault();
    const body = `${message}\n\n${name}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const blocks = [
    { icon: Phone, title: c.mobile, text: c.mobileText, value: SITE.phone, href: `tel:${SITE.phone.replace(/\s/g, "")}` },
    { icon: Mail, title: c.email, text: c.emailText, value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, title: c.location, text: c.locationText, value: SITE.address, href: SITE.map },
  ];

  return (
    <>
      <Banner title={c.title} subtitle={c.subtitle} />
      <section className="mx-auto max-w-[560px] px-5 py-24 text-center">
        <h2 className="text-[23px] font-semibold leading-7 text-navy">{c.reach}</h2>
        <p className="mt-11 text-left font-medium">{c.reachText}</p>
      </section>

      <section className="bg-navy px-5 py-16 text-center text-white">
        <div className="mx-auto max-w-[310px] space-y-16">
          {blocks.map((b) => (
            <div key={b.title}>
              <span className="mx-auto grid size-[42px] place-items-center bg-white">
                <b.icon className="size-6 text-navy" />
              </span>
              <h2 className="mt-4 text-[23px] font-semibold leading-7">{b.title}</h2>
              <p className="mt-7 font-medium">{b.text}</p>
              <span className="mx-auto mt-5 block h-1 w-[129px] bg-white" />
              <a href={b.href} className="mt-3 inline-block font-medium hover:text-gold" {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {b.value}
              </a>
            </div>
          ))}
        </div>
        <a href={SITE.map} target="_blank" rel="noopener noreferrer" className="mx-auto mt-12 flex h-[68px] w-full max-w-[396px] items-center justify-center rounded-[10px] bg-white text-xl font-bold text-navy transition-colors hover:bg-gold">
          {c.visit}
        </a>
      </section>

      <section className="mx-auto max-w-[400px] px-5 py-10">
        <h2 className="border-b border-navy/30 pb-5 text-center text-[23px] font-semibold leading-7 text-navy">{c.enquiry}</h2>
        <form onSubmit={send} className="mx-auto mt-16 max-w-[333px] space-y-4">
          <input aria-label={c.yourName} placeholder={c.yourName} required value={name} onChange={(e) => setName(e.target.value)} className={`${field} h-9`} autoComplete="name" />
          <input aria-label={c.subject} placeholder={c.subject} required value={subject} onChange={(e) => setSubject(e.target.value)} className={`${field} h-[50px]`} />
          <div className="relative">
            <textarea aria-label={c.message} placeholder={c.message} required maxLength={MAX} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} h-[189px] resize-none py-5`} />
            <span className="absolute right-4 top-1.5 text-[10px] font-medium text-muted">
              {message.length}/{MAX}
            </span>
          </div>
          <div className="pt-1 text-center">
            <button type="submit" className="h-8 w-[150px] bg-navy text-[15px] font-semibold text-white transition-colors hover:bg-brand">
              {c.send}
            </button>
            <p className="mt-3 text-xs text-muted">{c.sendHint}</p>
          </div>
        </form>
      </section>
    </>
  );
}

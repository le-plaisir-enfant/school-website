import { PersonCard } from "@/components/person-card";
import { Banner, Photo } from "@/components/site";
import { useT } from "@/lib/i18n";

const paragraphs = (text: string) => text.split("\n\n").map((p) => <p key={p.slice(0, 24)} className="mb-4 last:mb-0">{p}</p>);

export default function AboutPage() {
  const { t, images: IMAGES, people } = useT();
  const a = t.about;
  const cards = [
    [a.vision, a.visionText],
    [a.mission, a.missionText],
    [a.values, a.valuesText],
  ];
  return (
    <>
      <Banner title={a.title} />
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-9">
        <section className="grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-8 text-center text-[30px] font-semibold leading-9 text-navy">{a.philosophy}</h2>
            <div className="font-medium">{paragraphs(a.philosophyText)}</div>
          </div>
          <Photo src={IMAGES.philosophy} alt={a.philosophy} className="h-[416px]" overlay="linear-gradient(90deg, rgba(8,21,55,0.84) 0%, rgba(8,21,55,0.5) 50%, rgba(255,255,255,0) 100%)" />
        </section>

        <section className="mt-16 grid items-start gap-8 lg:grid-cols-2">
          <Photo src={IMAGES.history} alt={a.history} className="order-2 h-[445px] lg:order-1" overlay="linear-gradient(180deg, rgba(8,21,55,0.84) 0%, rgba(8,21,55,0.5) 50%, rgba(255,255,255,0) 100%)" />
          <div className="order-1 lg:order-2">
            <h2 className="mb-8 text-center text-[30px] font-semibold leading-9 text-navy">{a.history}</h2>
            <div className="font-medium text-muted">{paragraphs(a.historyText)}</div>
          </div>
        </section>

        <section className="mx-auto mt-20 grid max-w-[1228px] gap-8 md:grid-cols-3">
          {cards.map(([title, text]) => (
            <article key={title} className="rounded-[20px] bg-white px-6 py-5 text-center shadow-[4px_4px_10px_4px_rgba(0,0,0,0.25)]">
              <h2 className="text-[25px] font-semibold leading-[30px] text-navy">{title}</h2>
              <span className="mx-auto mt-2 block h-px w-40 bg-navy/40" />
              <p className="mt-5 font-medium">{text}</p>
            </article>
          ))}
        </section>

        <section className="mt-20">
          <h2 className="mb-8 text-[30px] font-semibold leading-9 text-navy">{a.leadership}</h2>
          <div className="space-y-16">
            {people.length
              ? people.map((p) => <PersonCard key={p.name + p.role} role={p.role} person={p} />)
              : a.roles.map((role) => <PersonCard key={role} role={role} bioLabel={a.shortBio} />)}
          </div>
        </section>
      </div>
    </>
  );
}

import { PersonCard } from "@/components/person-card";
import { Banner } from "@/components/site";
import { useT } from "@/lib/i18n";

export default function StaffPage() {
  const { t, people } = useT();
  const s = t.staff;
  return (
    <>
      <Banner title={s.title} subtitle={s.subtitle} />
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-[135px]">
        <div className="max-w-[497px]">
          <h2 className="text-center text-[30px] font-semibold leading-9 text-navy">{s.heading}</h2>
          <p className="mt-9 font-medium">{s.intro}</p>
        </div>
        <div className="mt-20 space-y-16">
          {people.length ? people.map((p) => <PersonCard key={p.name + p.role} role={p.role} person={p} />) : s.roles.map((role) => <PersonCard key={role} role={role} />)}
        </div>
      </div>
    </>
  );
}

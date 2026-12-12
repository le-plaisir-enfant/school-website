import type { Person } from "@/content/en";
import { useT } from "@/lib/i18n";

/**
 * A leader's card. With a `person` (added in the MIS under Website/CMS → Staff)
 * it shows their details; otherwise it is the placeholder from the design.
 */
export function PersonCard({ role, bioLabel, person }: { role: string; bioLabel?: string; person?: Person }) {
  const { t } = useT();
  return (
    <article className="flex items-stretch gap-5">
      {person?.image ? (
        <img src={person.image} alt={person.name} className="size-[180px] shrink-0 rounded-[20px] object-cover shadow-[4px_4px_10px_4px_rgba(0,0,0,0.25)]" />
      ) : (
        <div className="grid size-[180px] shrink-0 place-items-center rounded-[20px] bg-white text-[15px] font-medium text-muted shadow-[4px_4px_10px_4px_rgba(0,0,0,0.25)]">[{t.common.picture}]</div>
      )}
      <div className="flex flex-col py-3 font-medium">
        <h3 className="font-bold text-navy">{person?.role || role}</h3>
        {person ? <p className="mt-4">{person.name}</p> : <p className="mt-4 text-muted">[{t.common.name}]</p>}
        {person ? person.bio && <p className="mt-6 max-w-[640px] whitespace-pre-line">{person.bio}</p> : <p className="mt-6 text-muted">[{bioLabel ?? t.common.biography}]</p>}
      </div>
    </article>
  );
}

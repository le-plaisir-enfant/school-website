"use client";

import { useT } from "@/lib/i18n";

/**
 * A leader's card. Names, biographies and pictures are placeholders in the
 * design too; they are shown as such until the school provides them.
 */
export function PersonCard({ role, bioLabel }: { role: string; bioLabel?: string }) {
  const { t } = useT();
  return (
    <article className="flex items-stretch gap-5">
      <div className="grid size-[180px] shrink-0 place-items-center rounded-[20px] bg-white text-[15px] font-medium text-muted shadow-[4px_4px_10px_4px_rgba(0,0,0,0.25)]">[{t.common.picture}]</div>
      <div className="flex flex-col py-3 font-medium">
        <h3 className="font-bold text-navy">{role}</h3>
        <p className="mt-4 text-muted">[{t.common.name}]</p>
        <p className="mt-6 text-muted">[{bioLabel ?? t.common.biography}]</p>
      </div>
    </article>
  );
}

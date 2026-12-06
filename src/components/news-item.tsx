import { CalendarDays } from "lucide-react";
import type { ReactNode } from "react";
import { Photo } from "./site";

/** Picture on the left, title / date / text on the right. Used on Home and News. */
export function NewsItem({ image, title, date, text, children }: { image?: string; title: string; date?: string; text: string; children?: ReactNode }) {
  return (
    <article className="grid gap-6 sm:grid-cols-[300px_1fr]">
      <Photo src={image} alt={title} className="h-[272px] w-full" />
      <div className="flex flex-col items-start">
        <h3 className="text-[25px] font-semibold leading-[30px] text-navy">{title}</h3>
        {date && (
          <p className="mt-4 flex items-center gap-2 font-medium">
            <CalendarDays className="size-5 text-brand" /> {date}
          </p>
        )}
        <p className="mt-5 max-w-[550px] font-medium">{text}</p>
        {children && <div className="mt-auto pt-6">{children}</div>}
      </div>
    </article>
  );
}

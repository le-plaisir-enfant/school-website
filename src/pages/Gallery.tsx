import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Banner, Logo, Modal, Photo } from "@/components/site";
import { useT } from "@/lib/i18n";

export default function GalleryPage() {
  const { t, site: SITE, images: IMAGES } = useT();
  const g = t.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [photo, setPhoto] = useState<number | null>(null);
  const event = open === null ? null : g.items[open];
  // Photos come with the event when it was added in the MIS, otherwise from the built-in set.
  const photosOf = (i: number) => g.items[i]?.photos ?? IMAGES.events[i] ?? [];
  const photos = open === null ? [] : photosOf(open);

  // Arrow keys move between photos in the viewer.
  useEffect(() => {
    if (photo === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setPhoto((p) => (p === null ? p : Math.min(photos.length - 1, p + 1)));
      if (e.key === "ArrowLeft") setPhoto((p) => (p === null ? p : Math.max(0, p - 1)));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [photo, photos.length]);

  return (
    <>
      <Banner title={g.title} subtitle={g.subtitle} />
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-[53px]">
        <h2 className="text-[23px] font-semibold leading-7 text-navy">{g.events}</h2>
        <div className="mt-10 grid gap-x-10 gap-y-20 lg:grid-cols-2">
          {g.items.map((item, i) => (
            <article key={item.title} className="flex flex-col rounded-[10px] bg-white pb-3 shadow-[4px_4px_4px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
              <header className="flex items-center gap-2.5 px-2.5 pt-3">
                <Logo size={44} />
                <div>
                  <p className="text-[13px] font-bold leading-4">{SITE.name}</p>
                  <p className="mt-1.5 text-[13px] font-medium leading-4 text-muted">{item.date}</p>
                </div>
              </header>
              <h3 className="px-2.5 py-5 font-bold">{item.title}</h3>
              <Photo src={photosOf(i)[0]} alt={item.title} className="h-[165px]" />
              <p className="line-clamp-2 px-2.5 pt-2 text-[13px] leading-4">{item.text}</p>
              <button onClick={() => setOpen(i)} className="mx-auto mt-5 h-[29px] w-[146px] bg-navy text-[13px] font-bold text-white transition-colors hover:bg-brand">
                {g.open}
              </button>
            </article>
          ))}
        </div>
      </div>

      {event && photo === null && (
        <Modal label={event.title} onClose={() => setOpen(null)} className="max-w-[800px]">
          <div className="px-5 pb-6 pt-16 sm:px-[18px]">
            <h2 className="text-center text-xl font-bold leading-6">{event.title}</h2>
            <p className="mx-auto mt-9 max-w-[552px]">{event.text}</p>
            <h3 className="mt-12 text-center text-xl font-bold leading-6">{g.photos}</h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {photos.map((src, i) => (
                <button key={i} onClick={() => setPhoto(i)} aria-label={`${g.photo} ${i + 1}`} className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                  <Photo src={src} alt={`${event.title} – ${g.photo} ${i + 1}`} className="h-[281px]" />
                </button>
              ))}
            </div>
          </div>
        </Modal>
      )}

      {event && photo !== null && (
        <Modal label={`${event.title} – ${g.photo} ${photo + 1}`} onClose={() => setPhoto(null)} dark className="max-w-[639px]">
          <div className="flex min-h-[620px] items-center gap-2 px-2 py-16">
            <button onClick={() => setPhoto(photo - 1)} disabled={photo === 0} aria-label={t.common.previous} className="rounded-full p-1 hover:bg-white/15 disabled:invisible">
              <ChevronLeft className="size-7" />
            </button>
            <Photo src={photos[photo]} alt={`${event.title} – ${g.photo} ${photo + 1}`} className="h-[458px] flex-1" />
            <button onClick={() => setPhoto(photo + 1)} disabled={photo === photos.length - 1} aria-label={t.common.next} className="rounded-full p-1 hover:bg-white/15 disabled:invisible">
              <ChevronRight className="size-7" />
            </button>
          </div>
          <p className="pb-4 text-center text-xs text-white/70">
            {photo + 1} / {photos.length}
          </p>
        </Modal>
      )}
    </>
  );
}

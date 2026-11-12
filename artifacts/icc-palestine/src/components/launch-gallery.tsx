import { useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { useLang } from '@/lib/i18n';
import { launchPhotos as photos } from '@/data/launch-photos';

const base = import.meta.env.BASE_URL;

const copy = {
  en: { tag: 'Launch · 12 August 2026 · Ramallah', title: 'The day, in frames.', body: 'Five photographs from the launch of ICC Palestine. Select any frame to view it in full.', open: 'View full size', prev: 'Previous photo', next: 'Next photo', close: 'Close', of: 'of' },
  ar: { tag: 'الإطلاق · 12 آب 2026 · رام الله', title: 'اليوم، في لقطات.', body: 'خمس صور من إطلاق غرفة التجارة الدولية – فلسطين. اختر أي لقطة لعرضها بالحجم الكامل.', open: 'عرض بالحجم الكامل', prev: 'الصورة السابقة', next: 'الصورة التالية', close: 'إغلاق', of: 'من' },
};

// grid placement per photo index (desktop 12-col)
const spans = [
  'md:col-span-8 md:row-span-2',
  'md:col-span-4 md:row-span-3',
  'md:col-span-4 md:row-span-1',
  'md:col-span-4 md:row-span-1',
  'md:col-span-12 md:row-span-2',
];
// order: 71 lead, 74 portrait tower, 72, 73, 75
const order = [0, 3, 1, 2, 4];

export default function LaunchGallery() {
  const { lang } = useLang();
  const c = copy[lang];
  const [idx, setIdx] = useState<number | null>(null);
  const n = photos.length;
  const go = (d: number) => setIdx((i) => (i === null ? i : (i + d + n) % n));
  const cur = idx !== null ? photos[order[idx]] : null;
  const rtl = lang === 'ar';
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(rtl ? -1 : 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(rtl ? 1 : -1); }
  };

  return (
    <section className="bg-[#0b0e14] text-[#f6f4ef] relative overflow-hidden" aria-labelledby="launch-gallery-title" data-testid="section-launch-gallery">
      <div className="absolute top-0 start-0 h-full w-[6px] bg-primary" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="reveal grid md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7cc0ff]">{c.tag}</p>
            <h2 id="launch-gallery-title" className="font-display mt-5 text-5xl md:text-8xl font-extrabold leading-[0.92]">{c.title}</h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-white/60">{c.body}</p>
        </div>

        <ul className="mt-14 grid grid-cols-1 md:grid-cols-12 md:auto-rows-[13rem] lg:auto-rows-[15rem] gap-3 md:gap-4">
          {order.map((pi, slot) => {
            const p = photos[pi];
            return (
              <li key={p.id} className={`reveal ${spans[slot]}`} style={{ transitionDelay: `${slot * 0.08}s` }}>
                <button type="button" onClick={() => setIdx(slot)} data-testid={`button-photo-${p.id}`}
                  className="group relative block h-full w-full overflow-hidden bg-[#141a24] text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  <img src={`${base}${p.file}`} alt={p.alt[lang]} width={p.w} height={p.h} loading="lazy" decoding="async"
                    className={`w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100 h-auto md:h-full ${p.h > p.w ? 'aspect-[4/5] md:aspect-auto object-top' : 'aspect-[3/2] md:aspect-auto'}`} />
                  <span className="pointer-events-none absolute inset-0 bg-primary/0 mix-blend-multiply transition-opacity duration-500 group-hover:bg-primary/30" aria-hidden />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0b0e14]/90 to-transparent" aria-hidden />
                  <span className="absolute top-0 start-0 bg-primary px-3 py-2 font-mono text-[11px] tracking-[0.18em] text-white" aria-hidden>
                    {String(slot + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute top-3 end-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#0b0e14]/50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>
                    <Maximize2 className="h-4 w-4" />
                  </span>
                  <span className="absolute bottom-0 inset-x-0 p-5">
                    <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#7cc0ff]">{p.label[lang]}</span>
                    <span className="mt-1 block text-sm md:text-base text-white/90 max-w-md">{p.caption[lang]}</span>
                    <span className="sr-only"> — {c.open}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <Dialog open={idx !== null} onOpenChange={(o) => !o && setIdx(null)}>
        <DialogContent onKeyDown={onKey} dir={rtl ? 'rtl' : 'ltr'}
          className="max-w-[min(96vw,1400px)] w-full rounded-none border-0 bg-[#0b0e14] text-[#f6f4ef] p-0 gap-0 overflow-hidden [&>button:last-child]:hidden">
          {cur && idx !== null && (
            <figure className="flex flex-col max-h-[94dvh]">
              <div className="relative flex-1 min-h-0 bg-black/40 flex items-center justify-center">
                <img key={cur.id} src={`${base}${cur.file}`} alt={cur.alt[lang]} width={cur.w} height={cur.h}
                  className="max-h-[78dvh] w-auto max-w-full object-contain animate-in fade-in duration-300 motion-reduce:animate-none" />
              </div>
              <figcaption className="flex flex-wrap items-center gap-4 border-t border-white/10 p-4 md:p-6">
                <span className="font-mono text-xs text-[#7cc0ff]" dir="ltr">{String(idx + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
                <div className="flex-1 min-w-[12rem]">
                  <DialogTitle className="font-display text-xl md:text-2xl font-bold">{cur.label[lang]}</DialogTitle>
                  <DialogDescription className="text-white/70 text-sm mt-1">{cur.caption[lang]}</DialogDescription>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => go(-1)} aria-label={c.prev} data-testid="button-photo-prev"
                    className="flex h-11 w-11 items-center justify-center border border-white/25 hover:bg-primary hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary">
                    <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label={c.next} data-testid="button-photo-next"
                    className="flex h-11 w-11 items-center justify-center border border-white/25 hover:bg-primary hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-primary">
                    <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
                  </button>
                  <DialogClose aria-label={c.close} data-testid="button-photo-close"
                    className="flex h-11 w-11 items-center justify-center bg-primary hover:bg-white hover:text-[#0b0e14] transition-colors focus-visible:outline-2 focus-visible:outline-white">
                    <X className="h-5 w-5" />
                  </DialogClose>
                </div>
              </figcaption>
            </figure>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

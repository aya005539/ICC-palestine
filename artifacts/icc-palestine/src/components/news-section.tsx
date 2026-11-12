import { ArrowUpRight, MapPin } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { events } from '@/data/news';

const base = import.meta.env.BASE_URL;

const copy = {
  en: {
    tag: 'News & events', title: 'On the record.', event: 'Event',
    coverage: 'Independent media coverage — not official ICC releases',
    coverageNote: 'A curated archive of third-party media coverage, not an exhaustive record. Some reports carry shared launch statements. Summaries are ours; full articles remain at the source.',
    lang: { en: 'English', ar: 'Arabic' }, orig: 'Original language', trans: 'Original title', read: 'Read article',
    newTab: '(opens in new tab)', count: 'articles',
  },
  ar: {
    tag: 'الأخبار والفعاليات', title: 'موثّق.', event: 'فعالية',
    coverage: 'تغطية إعلامية مستقلة — وليست بيانات رسمية لغرفة التجارة الدولية',
    coverageNote: 'أرشيف مختار للتغطية الإعلامية من جهات خارجية، وليس حصراً شاملاً. تنشر بعض التقارير بيانات مشتركة عن الإطلاق. الملخصات من إعدادنا؛ والمقالات الكاملة لدى المصادر.',
    lang: { en: 'الإنجليزية', ar: 'العربية' }, orig: 'لغة المقال الأصلية', trans: 'العنوان الأصلي', read: 'اقرأ المقال',
    newTab: '(يفتح في نافذة جديدة)', count: 'مقالات',
  },
};

export default function NewsSection() {
  const { lang } = useLang();
  const c = copy[lang];
  const fmt = (d: string) =>
    new Intl.DateTimeFormat(lang === 'ar' ? 'ar-PS' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(d));

  return (
    <section id="news" className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36" aria-labelledby="news-title">
      <div className="reveal">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{c.tag}</p>
        <h2 id="news-title" className="font-display mt-5 text-4xl md:text-6xl font-extrabold">{c.title}</h2>
      </div>

      {events.map((ev) => (
        <article key={ev.id} className="mt-14" data-testid={`event-${ev.id}`}>
          <div className="reveal grid lg:grid-cols-12 bg-[#0b0e14] text-[#f6f4ef]">
            {ev.image && (
              <div className="lg:col-span-5 relative min-h-[240px]">
                <img src={`${base}${ev.image}`} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-primary/25 mix-blend-multiply" />
              </div>
            )}
            <div className="lg:col-span-7 p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7cc0ff]">
                <span className="bg-primary text-white px-2 py-1">{c.event}</span>
                <time dateTime={ev.date} data-testid="text-event-date">{fmt(ev.date)}</time>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{ev.place[lang]}</span>
              </div>
              <h3 className="font-display mt-6 text-3xl md:text-5xl font-extrabold leading-[1.05]">{ev.title[lang]}</h3>
              <p className="mt-6 text-white/75 leading-relaxed">{ev.summary[lang]}</p>
            </div>
          </div>

          <div className="mt-16 reveal flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-foreground/80 pb-6">
            <h4 className="font-display text-2xl md:text-3xl font-bold max-w-2xl" data-testid="text-coverage-label">{c.coverage}</h4>
            <p className="max-w-sm text-sm text-muted-foreground">{c.coverageNote} <span className="font-mono">({ev.coverage.length} {c.count})</span></p>
          </div>

          <ol className="divide-y divide-border">
            {[...ev.coverage].sort((a, b) => b.date.localeCompare(a.date)).map((a, i) => {
              const translated = a.originalLang !== lang;
              return (
                <li key={a.id} className="reveal grid md:grid-cols-[4rem_1fr_auto] gap-4 md:gap-8 py-8" data-testid={`article-${a.id}`}>
                  <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                      <span className="text-foreground font-semibold">{a.publisher[lang]}</span>
                      <time dateTime={a.date}>{fmt(a.date)}</time>
                      <span>{c.orig}: {c.lang[a.originalLang]}</span>
                    </div>
                    <h5 className="font-display mt-3 text-xl md:text-2xl font-bold leading-snug">{a.title[lang]}</h5>
                    {translated && (
                      <p className="mt-2 text-sm text-muted-foreground">
                        <span className="font-mono text-[11px] uppercase tracking-widest">{c.trans}</span>{' · '}
                        <span lang={a.originalLang} dir={a.originalLang === 'ar' ? 'rtl' : 'ltr'}>{a.title[a.originalLang]}</span>
                      </p>
                    )}
                    <p className="mt-3 text-muted-foreground max-w-2xl">{a.summary[lang]}</p>
                  </div>
                  <a href={a.url} target="_blank" rel="noopener noreferrer" data-testid={`link-article-${a.id}`}
                    className="group self-start inline-flex items-center gap-2 border border-foreground/20 px-5 py-3 text-sm font-semibold hover:bg-primary hover:text-white hover:border-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                    {c.read}<span className="sr-only"> {a.publisher[lang]} {c.newTab}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45 rtl:-scale-x-100" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ol>
        </article>
      ))}
    </section>
  );
}

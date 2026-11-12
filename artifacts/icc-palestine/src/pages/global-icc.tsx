import { useEffect } from 'react';
import { ArrowUpRight, Languages } from 'lucide-react';
import { useLang } from '@/lib/i18n';

const base = import.meta.env.BASE_URL;

export default function GlobalICC() {
  const { t, lang, toggle } = useLang();
  useEffect(() => {
    const previous = document.title;
    document.title = 'Global ICC | ICC Palestine';
    return () => { document.title = previous; };
  }, []);
  return (
    <div className="grain min-h-screen bg-background text-foreground">
      <header className="bg-[#0b0e14] text-white">
        <div className="mx-auto max-w-7xl px-5 md:px-8 h-20 flex items-center justify-between gap-4">
          <a href={base} aria-label="ICC Palestine"><img src={`${base}logo-dark.jpg`} alt="ICC Palestine" className="h-12 w-auto" /></a>
          <div className="flex items-center gap-5">
            <a href={base} className="text-sm hover:text-primary">{lang === 'ar' ? 'العودة للرئيسية' : 'Back to home'}</a>
            <button onClick={toggle} className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm hover:bg-white hover:text-black">
              <Languages className="h-4 w-4" />{t.nav.toggle}
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{t.nav.resources}</p>
        <h1 className="font-display mt-5 text-4xl md:text-6xl font-extrabold">{t.resources.title}</h1>
        <div className="mt-14 grid sm:grid-cols-2 gap-4">
          {t.resources.items.map((r, i) => (
            <a key={r.u} href={r.u} target="_blank" rel="noopener noreferrer" data-testid={`link-resource-${i}`}
              className="group flex min-h-[220px] flex-col justify-between gap-6 border border-foreground/15 p-8 transition-colors hover:bg-[#0b0e14] hover:text-[#f6f4ef]">
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-primary">iccwbo.org</span>
                <ArrowUpRight className="h-7 w-7 rtl:-scale-x-100" />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold">{r.t}</h2>
                <p className="mt-2 text-muted-foreground group-hover:text-white/70">{r.d}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest opacity-50">{t.resources.ext}</p>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}

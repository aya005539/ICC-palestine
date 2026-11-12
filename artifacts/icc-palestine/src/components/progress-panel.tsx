import { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';

type S = 'done' | 'active' | 'scheduled';
const tone: Record<S, string> = {
  done: 'bg-[#0b0e14] text-[#f6f4ef] border-[#0b0e14]',
  active: 'bg-primary text-white border-primary',
  scheduled: 'bg-transparent text-foreground border-foreground border-dashed',
};

function Status({ s, label }: { s: S; label: string }) {
  return (
    <span data-testid={`status-${s}`} className={`inline-flex items-center gap-2 border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] ${tone[s]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s === 'active' ? 'bg-white animate-pulse motion-reduce:animate-none' : s === 'done' ? 'bg-primary' : 'border border-current'}`} />
      {label}
    </span>
  );
}

export default function ProgressPanel() {
  const { t, lang } = useLang();
  const p = t.progress;
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mt-20 grid lg:grid-cols-12 gap-10 lg:gap-14" data-testid="section-progress">
      <div className="lg:col-span-4 reveal">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{p.tag}</p>
        <h3 className="font-display mt-4 text-3xl md:text-4xl font-extrabold leading-[1.05]">{p.title}</h3>
        <p className="mt-4 text-muted-foreground">{p.body}</p>
        <ol className="relative mt-8 border-s-2 border-primary ps-6 space-y-6">
          {p.timeline.map((m, i) => (
            <li key={i} className="reveal relative" style={{ transitionDelay: `${i * 0.12}s` }} data-testid={`milestone-${i}`}>
              <span className={`absolute -start-[33px] top-1 h-4 w-4 ${i === p.timeline.length - 1 ? 'bg-primary' : 'bg-[#0b0e14]'}`} />
              <p className="font-mono text-xs text-primary">{m.d}</p>
              <p className={`mt-1 ${i === p.timeline.length - 1 ? 'font-display text-xl font-bold' : 'font-medium'}`}>{m.t}</p>
              <div className="mt-2"><Status s={m.s as S} label={p.status[m.s as S]} /></div>
            </li>
          ))}
        </ol>
      </div>
      <div className="lg:col-span-8 border-t border-foreground/80">
        {p.streams.map((w, i) => {
          const on = open === i;
          return (
            <div key={i} className="reveal border-b border-border" style={{ transitionDelay: `${i * 0.1}s` }} data-testid={`card-stream-${i}`}>
              <div className="py-7 grid grid-cols-[auto_1fr] gap-5">
                <span className="font-display text-5xl font-extrabold text-primary leading-none" dir="ltr">{i + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Status s={w.s as S} label={p.status[w.s as S]} />
                  </div>
                  <h4 className="font-display mt-3 text-2xl md:text-3xl font-bold leading-tight">{w.n}</h4>
                  {i === 1 && (
                    <a href="https://palconnect.org/" target="_blank" rel="noopener noreferrer"
                      data-testid="link-palconnect" className="mt-5 block max-w-md overflow-hidden rounded-sm text-foreground transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                      <img src={`${import.meta.env.BASE_URL}palconnect-logo-transparent.png`} alt="PalConnect — Connecting Palestinians, Building Partnerships"
                        width={1024} height={390} loading="lazy" className="h-auto w-full" />
                      <span className="flex items-center justify-between gap-3 bg-primary px-5 py-3 text-sm font-semibold text-white">
                        {lang === 'ar' ? 'زيارة منصة PalConnect' : 'Visit PalConnect'}
                        <span className="sr-only">{lang === 'ar' ? ' — يفتح في نافذة جديدة' : ' — opens in a new tab'}</span>
                        <ArrowUpRight aria-hidden className="h-4 w-4 rtl:-scale-x-100" />
                      </span>
                    </a>
                  )}
                  <p className="mt-2 text-muted-foreground">{w.sum}</p>
                  {w.hi && <p className="mt-4 border-s-4 border-primary bg-accent/60 px-4 py-3 text-sm font-medium">{w.hi}</p>}
                  <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} data-testid={`button-stream-${i}`}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary hover:text-foreground transition-colors">
                    {on ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}{on ? p.less : p.more}
                  </button>
                  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <ul className="overflow-hidden space-y-3">
                      {w.pts.map((m, j) => <li key={j} className="flex gap-3 first:mt-4"><span className="mt-2 h-2 w-2 shrink-0 bg-primary" /><span>{m}</span></li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

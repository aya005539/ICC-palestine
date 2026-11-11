import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, ArrowDown, Menu, X, Languages, Ship, Scale, Landmark, GraduationCap } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useLang } from '@/lib/i18n';

const base = import.meta.env.BASE_URL;
const icons = { trade: Ship, disputes: Scale, policy: Landmark, learning: GraduationCap } as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

function Arcs({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden fill="none">
      <rect x="40" y="0" width="36" height="600" fill="#0085FF" />
      {[150, 260, 370, 480].map((r, i) => (
        <path key={r} className="arc" style={{ animationDelay: `${i * 0.45}s` }}
          d={`M ${120} ${300 - r} A ${r} ${r} 0 0 1 ${120} ${300 + r}`}
          stroke="#0085FF" strokeWidth={i === 0 ? 46 : 30 - i * 5} strokeLinecap="butt" />
      ))}
    </svg>
  );
}

function Tag({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`font-mono text-xs uppercase tracking-[0.2em] ${light ? 'text-[#7cc0ff]' : 'text-primary'}`}>{children}</p>;
}

function Ext({ href, children, className = '', testid }: { href: string; children: ReactNode; className?: string; testid: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} data-testid={testid}>{children}</a>;
}

export default function Home() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useReveal();
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const nav = [
    ['about', t.nav.about], ['work', t.nav.work], ['membership', t.nav.membership], ['resources', t.nav.resources], ['board', t.nav.board],
  ] as const;
  const active = theme !== null ? t.work.items[theme] : null;
  const ActiveIcon = active ? icons[active.k as keyof typeof icons] : null;

  return (
    <div className="grain min-h-[100dvh] bg-background text-foreground overflow-x-hidden">
      {/* NAV */}
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-[#0b0e14]/92 backdrop-blur border-b border-white/10' : 'bg-transparent'}`}>
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" data-testid="link-logo" className="flex items-center">
            <img src={`${base}logo-dark.jpg`} alt="ICC Palestine" className="h-10 md:h-12 w-auto" />
          </a>
          <nav className="hidden lg:flex items-center gap-8">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} data-testid={`link-nav-${id}`} className="group relative text-sm text-white/75 hover:text-white transition-colors">
                {label}
                <span className="absolute -bottom-1 start-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={toggle} data-testid="button-lang" lang={lang === 'en' ? 'ar' : 'en'}
              className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-white hover:bg-white hover:text-[#0b0e14] transition-colors">
              <Languages className="h-4 w-4" />{t.nav.toggle}
            </button>
            <button onClick={() => setOpen(true)} aria-label={t.nav.menu} data-testid="button-menu" className="lg:hidden p-2 text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[70] bg-[#0b0e14] text-white flex flex-col p-6 animate-in fade-in duration-200">
          <div className="flex justify-between items-center">
            <img src={`${base}logo-dark.jpg`} alt="ICC Palestine" className="h-10" />
            <button onClick={() => setOpen(false)} aria-label={t.nav.close} data-testid="button-menu-close" className="p-2"><X className="h-7 w-7" /></button>
          </div>
          <nav className="mt-14 flex flex-col gap-2">
            {nav.map(([id, label], i) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} data-testid={`link-mobile-${id}`}
                className="font-display text-4xl py-3 border-b border-white/10 flex justify-between items-baseline hover:text-primary transition-colors">
                {label}<span className="font-mono text-xs text-white/40">0{i + 1}</span>
              </a>
            ))}
          </nav>
          <Arcs className="mt-auto h-40 w-40 self-end opacity-60" />
        </div>
      )}

      {/* HERO */}
      <section id="top" className="relative min-h-[100dvh] bg-[#0b0e14] text-[#f6f4ef] flex items-center overflow-hidden">
        <Arcs className="absolute -end-40 md:-end-20 top-1/2 -translate-y-1/2 h-[120vh] w-auto opacity-90 rtl:-scale-x-100" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b0e14_35%,transparent)] rtl:bg-[linear-gradient(-90deg,#0b0e14_35%,transparent)]" />
        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8 pt-28 pb-20">
          <div className="reveal"><Tag light>{t.hero.kicker}</Tag></div>
          <h1 className="font-display mt-6 text-[13vw] md:text-[7.5rem] leading-[0.92] font-extrabold">
            <span className="reveal block">{t.hero.l1}</span>
            <span className="reveal block text-primary" style={{ transitionDelay: '.15s' }}>{t.hero.l2}</span>
          </h1>
          <p className="reveal mt-8 max-w-xl text-lg md:text-xl text-white/70 leading-relaxed" style={{ transitionDelay: '.3s' }}>{t.hero.body}</p>
          <div className="reveal mt-10 flex flex-wrap gap-3" style={{ transitionDelay: '.45s' }}>
            <a href="#membership" data-testid="button-hero-membership" className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-white font-semibold hover:bg-white hover:text-[#0b0e14] transition-colors">
              {t.hero.cta1}<ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
            </a>
            <a href="#work" data-testid="button-hero-work" className="inline-flex items-center gap-3 border border-white/30 px-7 py-4 hover:border-primary hover:text-primary transition-colors">{t.hero.cta2}</a>
          </div>
        </div>
        <a href="#about" data-testid="link-scroll" className="absolute bottom-8 start-5 md:start-8 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/50 hover:text-white">
          <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />{t.hero.scroll}
        </a>
      </section>

      {/* MARQUEE */}
      <div className="bg-primary text-white py-5 overflow-hidden" dir="ltr" aria-hidden>
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-2xl md:text-3xl font-semibold">
          {[...t.marquee, ...t.marquee, ...t.marquee, ...t.marquee].map((w, i) => (
            <span key={i} className="flex items-center gap-12">{w}<span className="inline-block h-3 w-3 rounded-full border-2 border-white" /></span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 reveal">
            <Tag>{t.about.tag}</Tag>
            <h2 className="font-display mt-5 text-4xl md:text-6xl font-extrabold leading-[1]">{t.about.title}</h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-6 text-lg leading-relaxed text-muted-foreground reveal">
            <p className="text-foreground text-xl">{t.about.p1}</p>
            <p>{t.about.p2}</p>
          </div>
        </div>
        <div className="mt-20 grid md:grid-cols-3 border-t border-foreground/80">
          {t.about.pillars.map((p, i) => (
            <div key={p.t} className="reveal group relative py-10 md:px-8 md:first:ps-0 border-b md:border-b-0 md:border-e last:border-e-0 border-border" style={{ transitionDelay: `${i * 0.1}s` }} data-testid={`card-pillar-${i}`}>
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <h3 className="font-display mt-3 text-3xl font-bold group-hover:text-primary transition-colors">{p.t}</h3>
              <p className="mt-3 text-muted-foreground">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GLOBAL FIGURES */}
      <section className="bg-[#0b0e14] text-[#f6f4ef] relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
          <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-block border border-primary/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7cc0ff]">{t.global.tag}</span>
              <h2 className="font-display mt-6 text-4xl md:text-6xl font-extrabold">{t.global.title}</h2>
            </div>
            <p className="max-w-xs text-sm text-white/50">{t.global.note}</p>
          </div>
          <div className="mt-16 grid md:grid-cols-3 gap-px bg-white/10">
            {t.global.stats.map((s, i) => (
              <div key={i} className="reveal bg-[#0b0e14] p-8 md:p-10 hover:bg-[#0f1520] transition-colors" style={{ transitionDelay: `${i * 0.12}s` }} data-testid={`stat-global-${i}`}>
                <div className="font-display text-6xl md:text-7xl font-extrabold text-primary" dir="ltr">{s.v}</div>
                <p className="mt-4 text-white/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36">
        <div className="reveal max-w-3xl">
          <Tag>{t.work.tag}</Tag>
          <h2 className="font-display mt-5 text-4xl md:text-6xl font-extrabold leading-[1]">{t.work.title}</h2>
        </div>
        <div className="mt-16 divide-y divide-border border-y border-foreground/80">
          {t.work.items.map((w, i) => {
            const Icon = icons[w.k as keyof typeof icons];
            return (
              <button key={w.k} onClick={() => setTheme(i)} data-testid={`button-theme-${w.k}`}
                className="reveal group grid w-full grid-cols-[auto_1fr_auto] md:grid-cols-[4rem_1fr_1fr_auto] items-center gap-6 py-8 md:py-10 text-start transition-colors hover:bg-primary hover:text-white px-2 md:px-4">
                <span className="font-mono text-sm text-primary group-hover:text-white">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-2xl md:text-4xl font-bold">{w.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground group-hover:text-white/80 md:hidden">{w.s}</p>
                </div>
                <p className="hidden md:block text-muted-foreground group-hover:text-white/85">{w.d}</p>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-current transition-transform group-hover:rotate-[-12deg]">
                  <Icon className="h-5 w-5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <Dialog open={theme !== null} onOpenChange={(o) => !o && setTheme(null)}>
        <DialogContent className="max-w-lg rounded-none border-0 bg-[#0b0e14] text-[#f6f4ef] p-0 overflow-hidden" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          {active && ActiveIcon && (
            <div>
              <div className="bg-primary p-8">
                <ActiveIcon className="h-8 w-8" />
                <DialogTitle className="font-display mt-6 text-3xl font-extrabold">{active.t}</DialogTitle>
                <p className="mt-1 text-white/85">{active.s}</p>
              </div>
              <div className="p-8">
                <DialogDescription className="text-white/75 text-base">{active.d}</DialogDescription>
                <ul className="mt-6 space-y-4">
                  {active.more.map((m, j) => (
                    <li key={j} className="flex gap-4"><span className="mt-2 h-2 w-2 shrink-0 bg-primary" /><span>{m}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* MEMBERSHIP */}
      <section id="membership" className="bg-primary text-white relative overflow-hidden">
        <Arcs className="absolute -start-10 bottom-0 h-[520px] w-auto opacity-20 [&_*]:!fill-white [&_*]:!stroke-white rtl:-scale-x-100" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36 grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 reveal">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">{t.member.tag}</p>
            <h2 className="font-display mt-5 text-4xl md:text-6xl font-extrabold leading-[1]">{t.member.title}</h2>
            <p className="mt-6 text-lg text-white/85">{t.member.body}</p>
            <h3 className="mt-10 font-mono text-xs uppercase tracking-[0.2em] text-white/70">{t.member.who}</h3>
            <ul className="mt-4 space-y-2">
              {t.member.whoList.map((w) => <li key={w} className="border-b border-white/25 pb-2">{w}</li>)}
            </ul>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 space-y-4">
            {t.member.steps.map((s, i) => (
              <div key={i} className="reveal bg-[#0b0e14] p-8 transition-transform hover:-translate-y-1" style={{ transitionDelay: `${i * 0.1}s` }} data-testid={`card-step-${i}`}>
                <div className="flex items-baseline gap-5">
                  <span className="font-display text-5xl font-extrabold text-primary">{i + 1}</span>
                  <div>
                    <h4 className="font-display text-2xl font-bold">{s.t}</h4>
                    <p className="mt-2 text-white/70">{s.d}</p>
                  </div>
                </div>
              </div>
            ))}
            <Ext href="https://iccwbo.org/become-a-member/" testid="link-membership-official"
              className="reveal group mt-6 flex items-center justify-between bg-[#f6f4ef] text-[#0b0e14] p-6 font-semibold hover:bg-white transition-colors">
              {t.member.cta}<ArrowUpRight className="h-6 w-6 transition-transform group-hover:rotate-45 rtl:-scale-x-100" />
            </Ext>
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-36">
        <div className="reveal"><Tag>{t.resources.tag}</Tag>
          <h2 className="font-display mt-5 text-4xl md:text-6xl font-extrabold">{t.resources.title}</h2></div>
        <div className="mt-14 grid sm:grid-cols-2 gap-4">
          {t.resources.items.map((r, i) => (
            <Ext key={r.u} href={r.u} testid={`link-resource-${i}`}
              className={`reveal group relative flex min-h-[220px] flex-col justify-between border border-foreground/15 p-8 transition-colors hover:bg-[#0b0e14] hover:text-[#f6f4ef] ${i === 0 ? 'sm:row-span-1' : ''}`}>
              <div className="flex justify-between items-start">
                <span className="font-mono text-xs text-primary">iccwbo.org</span>
                <ArrowUpRight className="h-7 w-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary rtl:-scale-x-100" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-bold">{r.t}</h3>
                <p className="mt-2 text-muted-foreground group-hover:text-white/70">{r.d}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-widest opacity-50">{t.resources.ext}</p>
              </div>
            </Ext>
          ))}
        </div>
      </section>

      {/* BOARD */}
      <section id="board" className="bg-muted">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32 grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 reveal">
            <Tag>{t.board.tag}</Tag>
            <h2 className="font-display mt-5 text-5xl md:text-7xl font-extrabold text-primary" data-testid="text-board-status">{t.board.title}</h2>
            <p className="mt-6 text-lg text-muted-foreground">{t.board.body}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7 grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="reveal aspect-[3/4] border-2 border-dashed border-foreground/20 flex flex-col items-center justify-center p-3 text-center" style={{ transitionDelay: `${i * 0.06}s` }}>
                <div className="h-12 w-12 rounded-full border-2 border-dashed border-primary/50" />
                <span className="mt-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{t.board.seat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0b0e14] text-[#f6f4ef]">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20">
          <p className="font-display text-4xl md:text-7xl font-extrabold leading-[1] max-w-4xl">{t.footer.line}</p>
          <div className="mt-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-t border-white/10 pt-10">
            <img src={`${base}logo-dark.jpg`} alt="ICC Palestine" className="h-20 w-auto self-start" />
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/60">
              {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-primary" data-testid={`link-footer-${id}`}>{label}</a>)}
            </div>
            <div className="text-sm text-white/50 md:text-end">
              <p>{t.footer.note}</p>
              <p className="mt-1">&copy; {new Date().getFullYear()} {t.footer.rights}</p>
              <a href="#top" className="mt-3 inline-block text-primary hover:underline" data-testid="link-top">{t.footer.top}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

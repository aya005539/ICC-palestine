import { useState } from 'react';
import { BOARD, type BoardMember } from '@/data/board';
import { useLang } from '@/lib/i18n';

const base = import.meta.env.BASE_URL;

function Portrait({ m, lang, pending }: { m: BoardMember; lang: 'en' | 'ar'; pending: string }) {
  const [failed, setFailed] = useState(false);
  const show = m.photo && !failed;
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#0b0e14]">
      {show ? (
        <img src={`${base}board/${m.photo}`} alt={m.name[lang]} loading="lazy" onError={() => setFailed(true)}
          className="h-full w-full object-cover object-[50%_22%] grayscale-[15%] transition-transform duration-700 group-hover:scale-[1.04]"
          data-testid={`img-board-${m.id}`} />
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center text-[#f6f4ef]" data-testid={`placeholder-board-${m.id}`}>
          <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full opacity-40 rtl:-scale-x-100" aria-hidden fill="none">
            <rect x="14" y="0" width="8" height="250" fill="#0085FF" />
            {[60, 100, 140].map((r, i) => (
              <path key={r} d={`M 30 ${125 - r} A ${r} ${r} 0 0 1 30 ${125 + r}`} stroke="#0085FF" strokeWidth={10 - i * 3} />
            ))}
          </svg>
          <span className="relative font-display text-5xl md:text-6xl font-extrabold" dir={lang === 'ar' ? 'rtl' : 'ltr'}>{m.initials[lang]}</span>
          <span className="relative mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/55">{pending}</span>
        </div>
      )}
      <span className="absolute inset-x-0 bottom-0 h-1 origin-left rtl:origin-right scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
    </div>
  );
}

export default function BoardSection() {
  const { t, lang } = useLang();
  const b = t.board;
  const priorityIds = ['abdo-idrees', 'shireen-shelleh', 'abdelghani-attari'];
  const members = [
    ...priorityIds.flatMap((id) => BOARD.filter((member) => member.id === id)),
    ...BOARD.filter((member) => !priorityIds.includes(member.id)).sort((a, b) =>
      a.name[lang].localeCompare(b.name[lang], lang, { sensitivity: 'base' }),
    ),
  ];
  return (
    <section id="board" className="bg-muted">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-8 items-end border-b border-foreground/80 pb-10">
          <div className="md:col-span-7 reveal">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{b.tag}</p>
            <h2 className="font-display mt-5 text-4xl md:text-6xl font-extrabold leading-[1]" data-testid="text-board-title">{b.title}</h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 reveal">
            <p className="text-muted-foreground">{b.body}</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-foreground/60" data-testid="text-board-count">
              <span className="text-primary">{lang === 'ar' ? '١٨' : '18'}</span> · {b.count}
            </p>
          </div>
        </div>
        <ol className="mt-12 grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-12">
          {members.map((m, i) => (
            <li key={m.id} className={`reveal group ${i === 2 ? 'col-start-1' : ''}`} style={{ transitionDelay: `${(i % 4) * 0.07}s` }} data-testid={`card-board-${m.id}`}>
              <Portrait m={m} lang={lang} pending={b.pending} />
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-mono text-xs text-primary" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl font-bold leading-tight" data-testid={`text-board-name-${m.id}`}>{m.name[lang]}</h3>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{b.member}</p>
              <ul className="mt-3 space-y-2 border-s-2 border-primary/40 ps-3">
                {m.roles.map((r, j) => (
                  <li key={j} className="text-sm leading-snug">
                    <span className="font-semibold text-foreground">{r.role[lang]}</span>
                    {r.org && <span className="block text-muted-foreground">{r.org[lang]}</span>}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

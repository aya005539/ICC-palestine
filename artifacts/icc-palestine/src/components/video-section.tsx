import { useState } from 'react';
import { useLang } from '@/lib/i18n';

const BASE = import.meta.env.BASE_URL;

type Clip = { id: number; en: string; ar: string; dEn: string; dAr: string; dur: string; durAr: string; iso: string };

const CLIPS: Clip[] = [
  { id: 1, en: 'PalConnect presentation', ar: 'عرض منصة PalConnect', dEn: 'A presentation of the PalConnect platform, recorded at the ICC Palestine launch.', dAr: 'عرض لمنصة PalConnect، مسجّل خلال إطلاق غرفة التجارة الدولية – فلسطين.', dur: '2:45', durAr: '٢:٤٥', iso: 'PT2M45S' },
  { id: 2, en: 'Towards ICC Palestine', ar: 'نحو غرفة التجارة الدولية – فلسطين', dEn: 'A launch recording that opens with the title screen “Towards ICC Palestine”.', dAr: 'تسجيل من حفل الإطلاق يبدأ بشاشة عنوان «نحو غرفة التجارة الدولية – فلسطين».', dur: '6:03', durAr: '٦:٠٣', iso: 'PT6M3S' },
  { id: 3, en: 'Remarks from the launch', ar: 'كلمة خلال حفل الإطلاق', dEn: 'Remarks delivered during the ICC Palestine launch event.', dAr: 'كلمة أُلقيت خلال حفل إطلاق غرفة التجارة الدولية – فلسطين.', dur: '6:21', durAr: '٦:٢١', iso: 'PT6M21S' },
];

function LaunchClip({ clip, ar }: { clip: Clip; ar: boolean }) {
  const [failed, setFailed] = useState(false);
  const title = ar ? clip.ar : clip.en;
  const descId = `launch-video-desc-${clip.id}`;
  return (
    <article data-testid={`card-launch-video-${clip.id}`}
      className="group relative border border-white/15 bg-white/[0.03] transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-[#7cc0ff]/60 focus-within:border-[#7cc0ff]">
      <span aria-hidden className="absolute top-0 start-0 h-[2px] w-full origin-left rtl:origin-right scale-x-0 bg-[#0a84ff] transition-transform duration-500 group-hover:scale-x-100 group-focus-within:scale-x-100" />
      <video controls playsInline preload="none" poster={`${BASE}launch-video-${clip.id}.jpg`}
        aria-label={title} aria-describedby={descId} data-testid={`video-launch-${clip.id}`}
        className="w-full aspect-video bg-black block" onError={() => setFailed(true)}>
        <source src={`${BASE}api/media/launch-videos/${clip.id}.mp4`} type="video/mp4" onError={() => setFailed(true)} />
        {ar ? 'متصفحك لا يدعم تشغيل الفيديو.' : 'Your browser does not support video playback.'}
      </video>
      <div className="p-4 md:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-mono text-[11px] tracking-widest text-[#7cc0ff]">{String(clip.id).padStart(2, '0')}</span>
          <time dateTime={clip.iso} className="font-mono text-xs text-white/55" data-testid={`text-duration-${clip.id}`}>{ar ? clip.durAr : clip.dur}</time>
        </div>
        <h4 className="font-display font-bold text-lg md:text-xl mt-2 leading-snug">{title}</h4>
        <p id={descId} className="mt-2 text-sm text-white/65 leading-relaxed">{ar ? clip.dAr : clip.dEn}</p>
        {failed && <p role="alert" className="mt-3 text-sm text-red-300">{ar ? 'تعذر تحميل هذا التسجيل.' : 'This recording could not load.'}</p>}
      </div>
    </article>
  );
}

export default function VideoSection() {
  const { lang } = useLang();
  const [failed, setFailed] = useState(false);
  const ar = lang === 'ar';
  return (
    <section id="video" className="bg-[#0b0e14] text-[#f6f4ef] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#7cc0ff]">{ar ? 'فيديو — غرفة التجارة الدولية فلسطين' : 'Film — ICC Palestine'}</p>
        <div className="flex flex-wrap justify-between items-end gap-5 mt-5 mb-9">
          <h2 className="font-display font-bold text-4xl md:text-6xl">{ar ? 'صوت فلسطين في عالم الأعمال' : 'Palestine’s voice in business'}</h2>
          <span className="font-mono text-sm text-white/60">{ar ? 'دقيقتان و٣٠ ثانية' : '2 min 30 sec'}</span>
        </div>
        <video controls playsInline preload="none" poster={`${BASE}video-poster.jpg`}
          aria-label={ar ? 'فيديو غرفة التجارة الدولية فلسطين' : 'ICC Palestine film'}
          className="w-full aspect-video bg-black border border-white/15" onError={() => setFailed(true)}>
          <source src={`${BASE}api/media/icc-palestine.mp4`} type="video/mp4" />
          {ar ? 'متصفحك لا يدعم تشغيل الفيديو.' : 'Your browser does not support video playback.'}
        </video>
        {failed && <p role="alert" className="mt-4 text-red-300">{ar ? 'تعذر تحميل الفيديو. يرجى المحاولة لاحقاً.' : 'The video could not load. Please try again later.'}</p>}

        <div className="mt-16 md:mt-20 border-t border-white/15 pt-8">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#7cc0ff]">{ar ? 'تسجيلات الإطلاق' : 'Launch recordings'}</p>
              <h3 className="font-display font-bold text-2xl md:text-4xl mt-3">{ar ? 'من حفل الإطلاق' : 'From the launch'}</h3>
            </div>
            <span className="font-mono text-sm text-white/60">{ar ? '٣ تسجيلات' : '3 recordings'}</span>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {CLIPS.map((c) => <LaunchClip key={c.id} clip={c} ar={ar} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { useLang } from '@/lib/i18n';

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
        <video controls playsInline preload="none" poster={`${import.meta.env.BASE_URL}video-poster.jpg`}
          aria-label={ar ? 'فيديو غرفة التجارة الدولية فلسطين' : 'ICC Palestine film'}
          className="w-full aspect-video bg-black border border-white/15" onError={() => setFailed(true)}>
          <source src={`${import.meta.env.BASE_URL}api/media/icc-palestine.mp4`} type="video/mp4" />
          {ar ? 'متصفحك لا يدعم تشغيل الفيديو.' : 'Your browser does not support video playback.'}
        </video>
        {failed && <p role="alert" className="mt-4 text-red-300">{ar ? 'تعذر تحميل الفيديو. يرجى المحاولة لاحقاً.' : 'The video could not load. Please try again later.'}</p>}
      </div>
    </section>
  );
}

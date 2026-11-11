import { Link } from 'wouter';
import { useLang } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="min-h-[100dvh] bg-[#0b0e14] text-[#f6f4ef] flex flex-col items-center justify-center px-6 text-center">
      <p className="font-display text-[8rem] font-extrabold text-primary leading-none">404</p>
      <h1 className="font-display mt-4 text-3xl font-bold">{t.notFound.title}</h1>
      <Link href="/" className="mt-8 bg-primary px-6 py-3 text-white hover:bg-white hover:text-[#0b0e14]" data-testid="link-home">{t.notFound.back}</Link>
    </div>
  );
}

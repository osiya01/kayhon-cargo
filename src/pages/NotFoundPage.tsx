import { useTranslation } from 'react-i18next';
import { usePageMeta } from '../hooks/usePageMeta';
import { Arrow } from '../components/common/Illustrations';
import { Button, Container } from '../components/ui/ui';

export default function NotFoundPage() {
  const { t } = useTranslation();
  usePageMeta('notfound');
  return (
    <section className="py-24 sm:py-32"><Container className="relative">
      <Arrow className="absolute right-4 top-0 h-32 w-32 text-brand/30 sm:h-56 sm:w-56" />
      <p className="text-8xl font-extrabold text-brand sm:text-9xl">404</p>
      <h1 className="mt-4 text-3xl sm:text-5xl">{t('notfound.title')}</h1>
      <p className="mt-4 max-w-md text-lg text-ink/75">{t('notfound.text')}</p>
      <div className="mt-8"><Button to="/">{t('cta.home')}</Button></div>
    </Container></section>
  );
}

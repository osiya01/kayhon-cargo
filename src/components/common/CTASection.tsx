import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';
import { company } from '../../config/company';
import { Arrow } from './Illustrations';
import { Button, Container } from '../ui/ui';

export function CTASection() {
  const { t } = useTranslation();
  return (
    <section className="overflow-hidden bg-green py-16 text-white sm:py-24">
      <Container className="flex items-center gap-10 lg:gap-16">
        <Arrow className="hidden h-44 w-44 shrink-0 text-brand md:block lg:h-64 lg:w-64" />
        <div className="min-w-0">
          <Arrow className="mb-5 h-14 w-14 text-brand md:hidden" />
          <h2 className="max-w-3xl text-[clamp(1.6rem,6.5vw,3rem)] !text-white">{t('finalCta.title')}</h2>
          <p className="mt-5 text-lg text-white/80">{t('finalCta.text')}</p>
          <div className="mt-8"><Button href={company.links.telegramGroup}><Send size={18} />{t('cta.telegram')}</Button></div>
        </div>
      </Container>
    </section>
  );
}

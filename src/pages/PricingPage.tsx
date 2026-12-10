import { useTranslation } from 'react-i18next';
import { Clock, Scale, Box, MapPin, PackageCheck, Plane, Send, ShoppingCart, Warehouse } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { company } from '../config/company';
import { usePageMeta } from '../hooks/usePageMeta';
import { Calculator } from '../components/common/Calculator';
import { CTASection } from '../components/common/CTASection';
import { Timeline } from '../components/common/Timeline';
import type { Step } from '../components/common/Timeline';
import { Container, PageHero, Reveal, SectionHeading } from '../components/ui/ui';

const stepIcons: LucideIcon[] = [ShoppingCart, MapPin, Send, Warehouse, Plane, PackageCheck];
const { perKg, perM3, daysMin, daysMax } = company.tariffs;

export default function PricingPage() {
  const { t } = useTranslation();
  usePageMeta('pricing');
  const steps = t('pricing.steps', { returnObjects: true }) as Step[];
  return (
    <>
      <PageHero title={t('pricing.title')} />
      <section className="py-16 sm:py-24"><Container className="grid gap-4 lg:grid-cols-12">
        <Reveal className="rounded-[2rem] bg-brand p-6 text-white sm:p-12 lg:col-span-7 lg:row-span-2">
          <Scale size={40} /><p className="mt-8 font-bold uppercase tracking-wide">{t('pricing.byWeight')}</p>
          <p className="mt-2 text-[clamp(3.5rem,16vw,6.5rem)] font-extrabold leading-none">≈ {perKg}</p>
          <p className="mt-2 text-2xl font-bold">{t('unit.somoni')} {t('unit.kg')}</p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2rem] bg-green p-6 sm:p-8 text-white lg:col-span-5">
          <Box size={32} className="text-brand" /><p className="mt-6 font-bold uppercase tracking-wide text-white/80">{t('pricing.byVolume')}</p>
          <p className="mt-1 text-[clamp(2.5rem,11vw,3.75rem)] font-extrabold leading-tight text-brand">≈ {perM3}</p>
          <p className="mt-1 text-xl font-bold">{t('unit.somoni')} {t('unit.m3')}</p>
        </Reveal>
        <Reveal delay={0.2} className="rounded-[2rem] border-2 border-green p-6 sm:p-8 lg:col-span-5">
          <Clock size={32} className="text-brand" /><p className="mt-6 font-bold uppercase tracking-wide text-green">{t('pricing.term')}</p>
          <p className="mt-1 text-[clamp(2.5rem,11vw,3.75rem)] font-extrabold leading-tight text-brand">{daysMin}–{daysMax}</p>
          <p className="mt-1 text-lg font-bold text-green">{t('unit.days')} · {t('pricing.route')}</p>
        </Reveal>
      </Container></section>
      <section className="bg-paper py-16 sm:py-24"><Container className="max-w-3xl"><Calculator /></Container></section>
      <CTASection />
      <section className="bg-paper py-16 sm:py-24"><Container>
        <Reveal><SectionHeading>{t('pricing.stepsTitle')}</SectionHeading><p className="mt-4 max-w-xl text-lg text-ink/75">{t('pricing.stepsText')}</p></Reveal>
        <div className="mt-12"><Timeline steps={steps} cols={6} icons={stepIcons} /></div>
      </Container></section>
    </>
  );
}

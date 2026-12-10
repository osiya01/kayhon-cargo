import { useTranslation } from 'react-i18next';
import { Image } from 'lucide-react';
import { company } from '../config/company';
import { images } from '../config/images';
import { usePageMeta } from '../hooks/usePageMeta';
import { Boxes } from '../components/common/Illustrations';
import { CTASection } from '../components/common/CTASection';
import { Container, PageHero, Reveal, SectionHeading } from '../components/ui/ui';

interface Item { t: string; d: string }

export default function AboutPage() {
  const { t } = useTranslation();
  usePageMeta('about');
  const values = t('about.values', { returnObjects: true }) as Item[];
  const why = t('why.items', { returnObjects: true }) as Item[];
  return (
    <>
      <PageHero title={t('about.title')} />
      <section className="py-16 sm:py-24"><Container className="grid items-center gap-10 lg:grid-cols-2">
        <p className="max-w-xl text-xl leading-relaxed">{t('about.text')}</p>
        {images.about ? <img src={images.about} alt={company.name} loading="lazy" className="rounded-3xl" /> : (
          <div className="relative rounded-3xl bg-mist p-6"><Boxes className="mx-auto w-full max-w-sm" />
            <p className="mt-2 flex items-center justify-center gap-2 text-sm text-green/70"><Image size={16} />{t('about.photoNote')}</p></div>)}
      </Container></section>
      <section className="bg-paper py-16 sm:py-24"><Container>
        <SectionHeading>{t('about.valuesTitle')}</SectionHeading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 0.06} className={`min-w-0 rounded-3xl p-6 sm:p-7 ${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i % 2 ? 'bg-green text-white' : 'bg-white'}`}>
              <div className="h-1.5 w-10 rounded bg-brand" />
              <h3 className={`mt-6 text-lg normal-case hyphens-auto xl:text-xl [overflow-wrap:anywhere] ${i % 2 ? '!text-white' : ''}`}>{v.t}</h3>
              <p className={`mt-2 text-sm sm:text-base ${i % 2 ? 'text-white/80' : 'text-ink/70'}`}>{v.d}</p>
            </Reveal>))}
        </div>
      </Container></section>
      <section className="py-16 sm:py-24"><Container>
        <SectionHeading>{t('why.title')}</SectionHeading>
        <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
          {why.map((w) => <li key={w.t} className="border-l-4 border-brand pl-5"><p className="text-lg font-extrabold text-green">{w.t}</p><p className="text-ink/75">{w.d}</p></li>)}
        </ul>
      </Container></section>
      <CTASection />
    </>
  );
}

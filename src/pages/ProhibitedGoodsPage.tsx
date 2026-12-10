import { useTranslation } from 'react-i18next';
import { CigaretteOff, Droplets, Pill, Sword, TriangleAlert } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { CTASection } from '../components/common/CTASection';
import { Container, PageHero, Reveal } from '../components/ui/ui';

interface Cat { t: string; items: string[] }
const icons: LucideIcon[] = [Pill, Droplets, Sword, CigaretteOff];

export default function ProhibitedGoodsPage() {
  const { t } = useTranslation();
  usePageMeta('prohibited');
  const cats = t('prohibited.cats', { returnObjects: true }) as Cat[];
  return (
    <>
      <PageHero title={t('prohibited.title')} text={t('prohibited.sub')} />
      <section className="py-16 sm:py-24"><Container>
        <div className="grid gap-4 md:grid-cols-2">
          {cats.map((c, i) => { const Icon = icons[i] ?? Pill; return (
            <Reveal key={c.t} delay={i * 0.07} className="min-w-0 rounded-[2rem] border-2 border-green/15 p-5 sm:p-10">
              <div className="flex items-center gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center sm:h-16 sm:w-16 rounded-2xl bg-brand text-white"><Icon size={32} /></span>
                <h2 className="min-w-0 text-lg [overflow-wrap:anywhere] sm:text-2xl">{c.t}</h2></div>
              <ul className="mt-6 space-y-2.5">{c.items.map((x) => <li key={x} className="flex items-center gap-3 text-base sm:text-lg"><span className="h-2 w-2 rounded-full bg-brand" />{x}</li>)}</ul>
            </Reveal>); })}
        </div>
        <div className="mt-6 flex items-start gap-4 rounded-3xl bg-brand p-6 text-white sm:p-8">
          <TriangleAlert size={32} className="shrink-0" /><p className="text-lg font-extrabold">{t('prohibited.warning')}</p>
        </div>
      </Container></section>
      <CTASection />
    </>
  );
}

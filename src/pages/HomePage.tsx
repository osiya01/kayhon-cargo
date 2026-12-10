import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ChevronRight, Headset, Rocket, ShieldCheck, Smile, Send, Instagram } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { company } from '../config/company';
import { usePageMeta } from '../hooks/usePageMeta';
import { Arrow, Boxes, RouteMap } from '../components/common/Illustrations';
import { Timeline } from '../components/common/Timeline';
import type { Step } from '../components/common/Timeline';
import { FAQ } from '../components/common/FAQ';
import { CTASection } from '../components/common/CTASection';
import { Button, Container, Reveal, SectionHeading } from '../components/ui/ui';

interface Item { t: string; d: string }
const { perKg, perM3, daysMin, daysMax } = company.tariffs;

function Hero() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-y-0 left-[calc(50%+7rem)] right-0 -mr-24 hidden skew-x-[-12deg] bg-green lg:block" aria-hidden />
      <Container className="relative grid items-center gap-8 py-10 sm:py-16 lg:grid-cols-12 lg:py-20">
        <div className="min-w-0 lg:col-span-6 xl:col-span-7">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 inline-flex rounded-full bg-green px-4 py-1.5 text-xs font-extrabold tracking-widest text-white">CHINA → TAJIKISTAN</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-[clamp(1.9rem,9vw,3.75rem)] xl:text-[clamp(3.5rem,5vw,4.5rem)]">
            {t('hero.pre')} <span className="text-brand">{t('hero.hl1')}</span> {t('hero.mid')} <span className="text-brand">{t('hero.hl2')}</span> {t('hero.post')}
          </motion.h1>
          <p className="mt-5 text-xl font-extrabold text-green">{t('hero.sub')}</p>
          <p className="mt-3 max-w-xl text-lg text-ink/75">{t('hero.desc')}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/#how">{t('cta.how')}</Button>
          </div>
        </div>
        <div className="relative mx-auto mt-6 w-full max-w-md min-w-0 lg:col-span-6 lg:mt-0 xl:col-span-5">
          <div className="rounded-[2.5rem] bg-green p-6 lg:bg-transparent lg:p-0">
            <Boxes className="w-full drop-shadow-2xl" />
          </div>
          <div className="absolute -left-2 bottom-2 sm:-left-8">
            <Arrow className="h-24 w-24 text-brand sm:h-36 sm:w-36" />
          </div>
          <div className="absolute -top-2 right-0 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-2xl font-extrabold text-brand">≈ {perKg}</p><p className="text-xs font-bold text-green">{t('unit.somoni')} {t('unit.kg')}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  const { t } = useTranslation();
  const cells = [
    { big: `≈ ${perKg}`, small: `${t('unit.somoni')} ${t('unit.kg')}`, cls: 'bg-brand text-white' },
    { big: `≈ ${perM3}`, small: `${t('unit.somoni')} ${t('unit.m3')}`, cls: 'bg-green text-white' },
    { big: `${daysMin}–${daysMax}`, small: t('unit.days'), cls: 'bg-mist text-green' },
  ];
  return (
    <section className="relative z-10 -mt-2">
      <Container className="grid gap-3 sm:grid-cols-3">
        {cells.map((c) => (
          <Link key={c.small} to="/pricing" className={`group flex items-center justify-between rounded-3xl px-6 py-5 ring-4 ring-white transition-transform hover:-translate-y-1 ${c.cls}`}>
            <div><p className="text-3xl font-extrabold sm:text-4xl">{c.big}</p><p className="text-sm font-semibold opacity-90">{c.small}</p></div>
            <ChevronRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </Container>
    </section>
  );
}

function Why() {
  const { t } = useTranslation();
  const items = t('why.items', { returnObjects: true }) as Item[];
  const icons: LucideIcon[] = [Rocket, ShieldCheck, Smile, Headset];
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal><SectionHeading>{t('why.title')}</SectionHeading></Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-12">
          {items.map((it, i) => {
            const Icon = icons[i] ?? Rocket;
            const span = i === 0 ? 'md:col-span-7 bg-green text-white' : i === 1 ? 'md:col-span-5 bg-mist' : i === 2 ? 'md:col-span-5 bg-mist' : 'md:col-span-7 bg-brand text-white';
            return (
              <Reveal key={it.t} delay={i * 0.08} className={`group rounded-3xl p-7 sm:p-9 ${span}`}>
                <Icon size={36} className={`transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${i === 0 ? 'text-brand' : i === 3 ? 'text-white' : 'text-brand'}`} />
                <h3 className={`mt-10 text-2xl ${i === 0 || i === 3 ? '!text-white' : ''}`}>{it.t}</h3>
                <p className={`mt-3 max-w-md ${i === 0 || i === 3 ? 'text-white/85' : 'text-ink/75'}`}>{it.d}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function How() {
  const { t } = useTranslation();
  const steps = t('how.steps', { returnObjects: true }) as Step[];
  return (
    <section id="how" className="scroll-mt-20 bg-paper py-16 sm:py-24">
      <Container>
        <Reveal><SectionHeading>{t('how.title')}</SectionHeading></Reveal>
        <div className="mt-12"><Timeline steps={steps} cols={4} /></div>
      </Container>
    </section>
  );
}

function Route() {
  const { t } = useTranslation();
  return (
    <section className="overflow-hidden bg-green py-20 text-white sm:py-28">
      <Container>
        <SectionHeading light>{t('route.title')}</SectionHeading>
        <div className="mt-10"><RouteMap china={t('route.china')} tj={t('route.tj')} /></div>
      </Container>
    </section>
  );
}

function HomeTariffs() {
  const { t } = useTranslation();
  return (
    <section className="py-20 sm:py-28">
      <Container className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading>{t('tariffs.title')}</SectionHeading>
          <div className="mt-6"><Button to="/pricing">{t('cta.allTariffs')}</Button></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          {[[`≈ ${perKg}`, t('unit.kg')], [`≈ ${perM3}`, t('unit.m3')], [`${daysMin}–${daysMax}`, t('unit.days')]].map(([a, b], i) => (
            <Reveal key={b} delay={i * 0.08} className="rounded-3xl border-2 border-green/15 p-6">
              <p className="text-4xl font-extrabold text-brand">{a}</p>
              <p className="mt-1 font-bold text-green">{i < 2 ? `${t('unit.somoni')} ${b}` : b}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Trust() {
  const { t } = useTranslation();
  return (
    <section className="bg-mist py-20 sm:py-28">
      <Container className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div><SectionHeading>{t('trust.title')}</SectionHeading><p className="mt-5 max-w-xl text-lg text-ink/75">{t('trust.text')}</p></div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Button href={company.links.instagram} variant="dark"><Instagram size={18} />Instagram</Button>
          <Button href={company.links.telegramGroup}><Send size={18} />{t('cta.community')}</Button>
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  const { t } = useTranslation();
  usePageMeta('home');
  return (
    <>
      <Hero /><Stats /><Why /><How /><Route /><HomeTariffs /><Trust />
      <section className="py-20 sm:py-28"><Container>
        <SectionHeading className="mx-auto text-center lg:max-w-none lg:whitespace-nowrap">{t('faq.title')}</SectionHeading>
        <div className="mx-auto mt-10 max-w-3xl"><FAQ /></div>
      </Container></section>
      <CTASection />
    </>
  );
}

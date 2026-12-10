import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle } from 'lucide-react';
import { company } from '../config/company';
import { usePageMeta } from '../hooks/usePageMeta';
import { SocialCards } from '../components/common/SocialCards';
import { Container, PageHero } from '../components/ui/ui';

export default function ContactsPage() {
  const { t } = useTranslation();
  usePageMeta('contacts');
  const { schedule, phone, whatsapp } = company;
  const rows = [[t('contacts.workDays'), schedule.workHours, false], [t('contacts.break'), schedule.breakHours, false], [t('contacts.off'), t('contacts.dayoff'), true]] as const;
  return (
    <>
      <PageHero title={t('contacts.title')} text={t('contacts.sub')} />
      <section className="py-16 sm:py-24"><Container className="grid gap-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7"><SocialCards />
          {/* TODO: заменить временные номера на реальные; ссылки tel:/WhatsApp включать только после замены (isPlaceholder: false) */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[[Phone, t('contacts.phone'), phone.value], [MessageCircle, t('contacts.whatsapp'), whatsapp.value]].map(([I, n, v]) => {
              const Icon = I as typeof Phone;
              return <div key={String(n)} className="flex items-center gap-4 rounded-3xl bg-mist p-5"><Icon className="text-brand" /><div><p className="text-sm text-ink/60">{String(n)}</p><p className="font-extrabold text-green">{String(v)}</p></div></div>;
            })}
          </div>
        </div>
        <div className="rounded-[2rem] bg-green p-6 text-white sm:p-9 lg:col-span-5">
          <h2 className="text-2xl !text-white">{t('contacts.scheduleTitle')}</h2>
          <dl className="mt-6 divide-y divide-white/15">
            {rows.map(([k, v, off]) => (
              <div key={k} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4"><dt className="text-white/80">{k}</dt>
                <dd className={`shrink-0 rounded-full px-4 py-1 font-extrabold ${off ? 'bg-white/15' : 'bg-brand'}`}>{v}</dd></div>))}
          </dl>
        </div>
      </Container></section>
    </>
  );
}

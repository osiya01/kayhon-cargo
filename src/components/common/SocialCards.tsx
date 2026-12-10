import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Facebook, Instagram, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { company } from '../../config/company';

interface Social { href: string; icon: LucideIcon; name: string; text: string; tone: string }

export function SocialCards() {
  const { t } = useTranslation();
  const items: Social[] = [
    { href: company.links.telegramBot, icon: Send, name: t('contacts.tgBot'), text: '@kayhon_cargo_bot', tone: 'bg-brand text-white' },
    { href: company.links.telegramGroup, icon: Send, name: t('contacts.tgGroup'), text: '@kayhon_group', tone: 'bg-green text-white' },
    { href: company.links.instagram, icon: Instagram, name: 'Instagram', text: '@kayhon_cargo', tone: 'bg-mist text-green' },
    { href: company.links.facebook, icon: Facebook, name: 'Facebook', text: t('contacts.fbText'), tone: 'bg-mist text-green' },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map(({ href, icon: Icon, name, text, tone }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer"
          className={`group flex min-h-36 min-w-0 flex-col justify-between rounded-3xl p-6 transition-transform hover:-translate-y-1 ${tone}`}>
          <div className="flex items-start justify-between"><Icon size={32} /><ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
          <div className="min-w-0"><p className="text-xl font-extrabold [overflow-wrap:anywhere]">{name}</p><p className="opacity-80 [overflow-wrap:anywhere]">{text}</p></div>
        </a>
      ))}
    </div>
  );
}

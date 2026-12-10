import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { company } from '../../config/company';

interface Item { q: string; a: string }
const { perKg, perM3, daysMin, daysMax } = company.tariffs;
const fill = (s: string): string => s.replace('{{kg}}', String(perKg)).replace('{{m3}}', String(perM3)).replace('{{min}}', String(daysMin)).replace('{{max}}', String(daysMax));

export function FAQ() {
  const { t } = useTranslation();
  const items = t('faq.items', { returnObjects: true }) as Item[];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-green/15 border-y border-green/15">
      {items.map((it, i) => (
        <div key={it.q}>
          <button className="flex min-h-16 w-full items-center justify-between gap-3 py-4 text-left text-base font-bold text-green sm:gap-4 sm:text-lg"
            aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span className="min-w-0">{it.q}</span>
            <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white"><Plus size={20} /></motion.span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <p className="max-w-2xl pb-5 leading-relaxed text-ink/80">{fill(it.a)}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

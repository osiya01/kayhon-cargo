import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { company } from '../../config/company';

type Mode = 'weight' | 'volume';

export function Calculator() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('weight');
  const [raw, setRaw] = useState('');
  const rate = mode === 'weight' ? company.tariffs.perKg : company.tariffs.perM3;
  const num = parseFloat(raw.replace(',', '.'));
  const valid = raw !== '' && Number.isFinite(num) && num > 0;
  const total = valid ? Math.round(num * rate * 100) / 100 : 0;
  const fmt = (n: number): string => n.toLocaleString('ru-RU', { maximumFractionDigits: 3 });

  const onChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const v = e.target.value;
    if (/^\d{0,6}([.,]\d{0,3})?$/.test(v)) setRaw(v); // только положительные числа, дроби допускаются
  };
  const modes: { id: Mode; label: string }[] = [{ id: 'weight', label: t('calc.weight') }, { id: 'volume', label: t('calc.volume') }];

  return (
    <div className="rounded-[2rem] bg-green p-4 text-white shadow-xl min-[400px]:p-5 sm:p-8">
      <h2 className="mb-5 text-2xl !text-white sm:text-3xl">{t('calc.title')}</h2>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-white/10 p-1" role="tablist">
        {modes.map((m) => (
          <button key={m.id} role="tab" aria-selected={mode === m.id} onClick={() => { setMode(m.id); setRaw(''); }}
            className={`min-h-11 min-w-0 rounded-full px-2 text-sm font-bold transition-colors sm:text-base ${mode === m.id ? 'bg-brand text-white' : 'text-white/80 hover:text-white'}`}>
            {m.label}
          </button>
        ))}
      </div>
      <label className="mt-6 block text-sm font-semibold text-white/80" htmlFor="calc-input">
        {t(mode === 'weight' ? 'calc.weightLabel' : 'calc.volumeLabel')}
      </label>
      <input id="calc-input" inputMode="decimal" autoComplete="off" value={raw} onChange={onChange} placeholder="0"
        aria-invalid={raw !== '' && !valid}
        className="mt-2 w-full min-w-0 rounded-2xl border-2 border-transparent bg-white px-4 py-4 text-2xl sm:px-5 sm:text-3xl font-extrabold text-green outline-none focus:border-brand" />
      <div className="mt-5 min-h-[7.5rem] rounded-2xl bg-white/10 p-5" aria-live="polite">
        <p className="text-sm text-white/70">{t('calc.result')}</p>
        <AnimatePresence mode="wait">
          <motion.div key={valid ? 'ok' : raw === '' ? 'empty' : 'err'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {valid ? (
              <>
                <p className="mt-1 text-[clamp(1.6rem,8vw,3rem)] font-extrabold leading-tight text-brand [overflow-wrap:anywhere]">≈ {fmt(total)} <span className="text-xl text-white">{t('unit.somoni')}</span></p>
                <p className="mt-1 text-sm text-white/70 [overflow-wrap:anywhere]">{fmt(num)} × {fmt(rate)} = {fmt(total)}</p>
              </>
            ) : (
              <p className={`mt-2 ${raw === '' ? 'text-white/60' : 'font-semibold text-brand'}`}>{raw === '' ? t('calc.hint') : t('calc.error')}</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/75">{t('calc.disclaimer')}</p>
    </div>
  );
}

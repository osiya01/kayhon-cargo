import { ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Reveal } from '../ui/ui';

export interface Step { t: string; d: string }
const V = {
  4: { grid: 'md:grid-cols-2 lg:grid-cols-4', line: 'md:hidden lg:block lg:left-0 lg:top-7 lg:h-0.5 lg:w-full', chev: 'lg:block' },
  6: { grid: 'md:grid-cols-3 xl:grid-cols-6', line: 'md:hidden xl:block xl:left-0 xl:top-7 xl:h-0.5 xl:w-full', chev: 'xl:block' },
} as const;

/** Вертикальная timeline на мобильных, сетка на планшетах, горизонтальная на десктопе. */
export function Timeline({ steps, cols, icons }: { steps: Step[]; cols: 4 | 6; icons?: LucideIcon[] }) {
  const v = V[cols];
  return (
    <ol className={`relative grid gap-10 md:gap-x-6 md:gap-y-12 ${v.grid}`}>
      <li aria-hidden className={`pointer-events-none absolute left-7 top-4 h-[calc(100%-2rem)] w-0.5 bg-brand/40 ${v.line}`} />
      {steps.map((s, i) => {
        const Icon = icons?.[i];
        return (
          <li key={s.t} className="relative min-w-0">
            <Reveal delay={i * 0.08} className="flex gap-5 md:block">
              <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand text-lg font-extrabold text-white">{String(i + 1).padStart(2, '0')}</span>
              <div className="min-w-0 md:mt-6">
                {Icon && <Icon size={26} className="mb-2 text-green" />}
                <h3 className="text-lg sm:text-xl">{s.t}</h3>
                <p className="mt-2 text-ink/75">{s.d}</p>
              </div>
            </Reveal>
            {i < steps.length - 1 && <ChevronRight className={`absolute -right-5 top-3.5 z-10 hidden text-brand ${v.chev}`} />}
          </li>
        );
      })}
    </ol>
  );
}

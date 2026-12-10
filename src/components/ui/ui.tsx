import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Variant = 'primary' | 'dark' | 'ghost' | 'light';
const styles: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand2',
  dark: 'bg-green text-white hover:bg-green2',
  ghost: 'border-2 border-green text-green hover:bg-green hover:text-white',
  light: 'bg-white text-green hover:bg-mist',
};
interface ButtonProps { to?: string; href?: string; variant?: Variant; children: ReactNode; className?: string }
export function Button({ to, href, variant = 'primary', children, className = '' }: ButtonProps) {
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>;
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}

export function SectionHeading({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <h2 className={`max-w-3xl text-[clamp(1.6rem,6.5vw,3rem)] ${light ? '!text-white' : ''} ${className}`}>
      {children}
    </h2>
  );
}

export function PageHero({ title, text }: { title: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-green text-white">
      <div className="pointer-events-none absolute -right-16 -top-10 h-[130%] w-20 rotate-[28deg] bg-brand sm:-right-24 sm:w-72" aria-hidden />
      <div className="pointer-events-none absolute -right-2 -top-10 h-[130%] w-6 rotate-[28deg] bg-green2 sm:-right-4 sm:w-10" aria-hidden />
      <Container className="relative py-16 sm:py-24">
        <h1 className="max-w-3xl pr-10 text-[clamp(1.75rem,8vw,3.75rem)] !text-white sm:pr-0">{title}</h1>
        {text && <p className="mt-6 max-w-xl pr-10 text-lg text-white/80 sm:pr-0">{text}</p>}
      </Container>
    </section>
  );
}

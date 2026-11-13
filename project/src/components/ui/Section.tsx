import type { ReactNode } from 'react';
import FadeIn from '@/components/ui/FadeIn';

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-20 px-6 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-400">{eyebrow}</p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {description && <p className="mt-4 leading-relaxed text-neutral-400">{description}</p>}
        </FadeIn>
        {children}
      </div>
    </section>
  );
}

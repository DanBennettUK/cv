import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  headingId: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export default function Section({ id, headingId, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className="mt-12 scroll-mt-6 border-t border-border pt-8 md:mt-16">
      <h2 id={headingId} className="text-[1.375rem] font-semibold leading-snug tracking-tight">
        {title}
      </h2>
      {intro ? (
        <p className="mt-2 max-w-[68ch] text-muted-foreground">{intro}</p>
      ) : null}
      <div className={intro ? 'mt-6' : 'mt-5'}>{children}</div>
    </section>
  );
}

import React from 'react';

interface SectionProps {
  id: string;
  index?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}

/**
 * Every section uses the same container width, vertical rhythm and heading block,
 * so the sections line up with each other down the page.
 * Heading order: one h1 in the hero → one h2 per section → h3 per card.
 */
const Section: React.FC<SectionProps> = ({ id, index, eyebrow, title, intro, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="scroll-mt-20 border-t border-line/60 py-16 sm:py-24 lg:py-28"
  >
    <div className="mx-auto w-full max-w-page px-4 sm:px-8">
      <header className="mb-12 text-center sm:mb-14">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
          {index && <span className="tabular-nums text-muted">{index}</span>}
          {index && <span aria-hidden="true" className="h-px w-4 bg-line" />}
          <span>{eyebrow}</span>
        </p>
        <h2 id={`${id}-title`} className="mt-3 text-h2 font-extrabold tracking-tight">
          {title}
        </h2>
        <div className="mx-auto mt-4 h-[2px] w-10 rounded-full bg-accent" />
        {intro && <p className="mx-auto mt-5 max-w-prose text-base text-muted">{intro}</p>}
      </header>
      {children}
    </div>
  </section>
);

export default Section;

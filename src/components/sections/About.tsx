import React from 'react';
import { Briefcase, Languages as LanguagesIcon, MapPin, Sparkles } from 'lucide-react';
import Section from '../Section';
import { ABOUT, HERO, LANGUAGES } from '../../data/content';
import { SITE } from '../../data/site';

const FACTS = [
  { icon: MapPin, label: 'Based in', value: `${SITE.locality}, ${SITE.countryName} · ${SITE.timezone}` },
  { icon: Briefcase, label: 'Experience', value: '5+ years — backend, data, AI (since May 2021)' },
  { icon: Sparkles, label: 'Right now', value: HERO.currentRole },
];

const About: React.FC = () => (
  <Section
    id="about"
    index="01"
    eyebrow="Who I am"
    title="About Me"
    intro="Backend first, data close behind, and now enterprise Agentic AI in production."
  >
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="card flex min-w-0 flex-col p-5 sm:p-9 lg:col-span-7">
        <div className="flex-1">
          {ABOUT.paragraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={index === 0 ? 'text-lead text-ink' : 'mt-4 text-muted'}
            >
              {paragraph}
            </p>
          ))}
          {ABOUT.opinion && <p className="mt-4 text-muted">{ABOUT.opinion}</p>}
          {ABOUT.personal && <p className="mt-4 text-muted">{ABOUT.personal}</p>}
        </div>

        {/* Concise career arc strip */}
        <ol className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 md:grid-cols-5">
          {ABOUT.arc.map((stop, idx) => (
            <li
              key={stop.org}
              className={`min-w-0 p-2.5 lg:p-3 ${idx === 0 ? 'bg-card-elev' : 'bg-card'} ${
                idx === ABOUT.arc.length - 1 ? 'col-span-2 sm:col-span-2 md:col-span-1' : ''
              }`}
            >
              <p
                className={`break-words text-xs font-semibold ${
                  idx === 0 ? 'text-accent' : 'text-ink'
                }`}
              >
                {stop.org}
              </p>
              <p className="mt-0.5 break-words font-mono text-xs leading-snug text-muted">
                {stop.sub}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-sm text-muted">{HERO.status}.</p>
      </div>

      <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
        <ul className="card shrink-0 divide-y divide-line">
          {FACTS.map((fact) => (
            <li key={fact.label} className="flex items-start gap-4 p-5 sm:p-6">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl accent-soft">
                <fact.icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {fact.label}
                </span>
                <span className="mt-1 block font-medium text-ink">{fact.value}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="card flex-1 p-5 sm:p-6">
          <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            <LanguagesIcon size={15} className="text-accent" aria-hidden="true" />
            Languages
          </h3>
          <dl className="mt-4 divide-y divide-line/70">
            {LANGUAGES.map((language) => (
              <div
                key={language.name}
                className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
              >
                <dt className="font-medium text-ink">{language.name}</dt>
                <dd className="text-right text-sm text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </Section>
);

export default About;

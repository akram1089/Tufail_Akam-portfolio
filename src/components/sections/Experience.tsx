import React from 'react';
import { Award, Calendar, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import Section from '../Section';
import { CERTIFICATIONS, EDUCATION, ROLES } from '../../data/content';

/**
 * Single left rail contained cleanly inside the list padding so dots align on
 * the 1px spine at every viewport width. Current role carries an amber edge.
 */
const Experience: React.FC = () => (
  <Section
    id="experience"
    index="03"
    eyebrow="Where I've worked"
    title="Experience"
    intro="Five roles across client full-stack delivery, financial data pipelines, enterprise asset platforms and banking AI systems."
  >
    <ol className="relative space-y-5 sm:pl-10">
      <div
        aria-hidden="true"
        className="absolute bottom-8 left-3 top-8 hidden w-px -translate-x-1/2 bg-line sm:block"
      />

      {ROLES.map((role) => (
        <li key={`${role.company}-${role.period}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[-1.75rem] top-9 hidden h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-page sm:block"
          >
            {role.current && (
              <span className="pulse-ring absolute inset-0 rounded-full bg-accent" />
            )}
          </span>

          <article className="card card-hover relative min-w-0 overflow-hidden p-5 sm:p-8">
            {role.current && (
              <span
                aria-hidden="true"
                className="absolute bottom-5 left-0 top-5 w-[3px] rounded-r-full bg-accent"
              />
            )}
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-h3 font-bold">
                    {role.url ? (
                      <a
                        href={role.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                      >
                        {role.company}
                        <ExternalLink size={14} aria-hidden="true" className="text-muted" />
                      </a>
                    ) : (
                      role.company
                    )}
                  </h3>
                  {role.current && (
                    <span className="accent-soft rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 font-semibold text-accent">{role.position}</p>
              </div>

              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs tabular-nums text-muted">
                <li className="flex flex-wrap items-center gap-1.5">
                  <Calendar size={14} aria-hidden="true" className="shrink-0" />
                  <span>{role.period}</span>
                  {role.tenure && !role.current && (
                    <span className="rounded bg-card-elev px-2 py-0.5 text-xs text-muted">
                      {role.tenure}
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden="true" className="shrink-0" />
                  {role.location}
                </li>
              </ul>
            </div>

            <p className="mt-4 border-l-2 border-accent/70 pl-3.5 text-sm font-medium text-ink/85 sm:text-base">
              {role.focus}
            </p>

            <ul className="mt-5 space-y-2.5">
              {role.bullets.map((bullet) => (
                <li key={bullet.slice(0, 28)} className="relative pl-5 text-sm text-ink/90 sm:text-base">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.68em] h-1.5 w-1.5 rounded-full bg-accent/80"
                  />
                  {bullet}
                </li>
              ))}
            </ul>

            <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line/70 pt-5">
              {role.stack.map((tech) => (
                <li key={tech} className="tag-muted">
                  {tech}
                </li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>

    <div className="mt-6 grid gap-5 md:grid-cols-2 sm:pl-10">
      <div className="card min-w-0 p-5 sm:p-7">
        <h3 className="flex items-center gap-2.5 border-b border-line/70 pb-4 text-h3 font-bold">
          <GraduationCap size={19} className="text-accent" aria-hidden="true" />
          Education
        </h3>
        <ul className="mt-4 divide-y divide-line/70">
          {EDUCATION.map((item) => (
            <li key={item.institution} className="py-3.5 first:pt-0 last:pb-0">
              <p className="font-semibold text-ink">{item.qualification}</p>
              <p className="mt-1 text-sm text-muted">{item.institution}</p>
              <p className="mt-1 font-mono text-xs tabular-nums text-accent">{item.period}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="card min-w-0 p-5 sm:p-7">
        <h3 className="flex items-center gap-2.5 border-b border-line/70 pb-4 text-h3 font-bold">
          <Award size={19} className="text-accent" aria-hidden="true" />
          Certifications
        </h3>
        <ul className="mt-4 divide-y divide-line/70">
          {CERTIFICATIONS.map((certification) => (
            <li
              key={certification.name}
              className="flex items-start gap-3 py-2.5 text-sm text-muted first:pt-0 last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`mt-[0.52em] h-1.5 w-1.5 shrink-0 rounded-full ${
                  certification.url ? 'bg-accent' : 'bg-accent/75'
                }`}
              />
              {certification.url ? (
                <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span>{certification.name}</span>
                    <ExternalLink
                      size={12}
                      aria-hidden="true"
                      className="shrink-0 self-center text-muted transition-colors group-hover:text-accent"
                    />
                  </a>
                  {certification.issuer && (
                    <span className="font-mono text-xs text-accent">{certification.issuer}</span>
                  )}
                </div>
              ) : (
                <span>{certification.name}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Experience;

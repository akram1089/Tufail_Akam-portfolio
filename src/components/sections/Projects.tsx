import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink, GitPullRequest, Github } from 'lucide-react';
import Section from '../Section';
import { CONTRIBUTIONS, OPEN_SOURCE, PROJECTS, type ProjectCategory } from '../../data/content';

const FILTERS: ('All' | ProjectCategory)[] = ['All', 'AI', 'Backend', 'Data', 'Full-stack'];

/**
 * Problem → what I built, for each project. `decisions`, `result` and `retro`
 * render only when content.ts has them, so the page never shows a placeholder.
 * Default filter is "All" so every project ships in the prerendered HTML.
 * With 6 projects in "All": #01 spans full width (flagship), #02–#05 form a
 * balanced 2×2 grid, and #06 spans full width as the archival full-stack row.
 */
const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="What I've built"
      title="Projects"
      intro="Enterprise and client work, so most of it has no public URL. Problem first, then the system I built."
    >
      {/* Discipline filter */}
      <div
        role="group"
        aria-label="Filter projects by discipline"
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {FILTERS.map((item) => {
          const count =
            item === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === item).length;
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                active
                  ? 'border-accent bg-accent text-page'
                  : 'border-line bg-card text-muted hover:border-accent/40 hover:text-ink'
              }`}
            >
              <span>{item}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  active ? 'text-page/80' : 'text-muted/75'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="grid gap-5 md:grid-cols-2">
        {visible.map((project) => {
          const realIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
          const isWide =
            filter === 'All' && (realIndex === 0 || realIndex === PROJECTS.length - 1);
          const isFlagship = realIndex === 0;

          return (
            <li key={project.slug} className={isWide ? 'md:col-span-2' : undefined}>
              <article
                className={`card card-hover card-lift flex h-full flex-col p-6 sm:p-8 ${
                  isFlagship ? 'border-l-2 border-l-accent' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="accent-soft rounded-full px-3 py-1 text-xs font-semibold">
                      {project.tag}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-muted">
                      {String(realIndex + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-muted">{project.context}</p>
                </div>

                <h3 className="mt-4 text-h3 font-bold tracking-tight sm:text-xl">
                  {project.title}
                </h3>

                {/* Inline SVG architecture flow — styled from CSS tokens for dark/light parity */}
                {project.architecture && (
                  <div className="surface-elev mt-5 overflow-x-auto rounded-xl border border-line p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                        {project.architecture.title}
                      </span>
                      <span className="font-mono text-xs text-accent">
                        {project.architecture.subtitle}
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 704 108"
                      className="block h-auto w-full min-w-[560px]"
                      role="img"
                      aria-label={project.architecture.steps.map((s) => s.heading).join(' to ')}
                    >
                      <defs>
                        <marker
                          id={`arch-arrow-${project.slug}`}
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" style={{ fill: 'rgb(var(--accent))' }} />
                        </marker>
                      </defs>
                      {project.architecture.steps.map((step, stepIndex) => {
                        const x = stepIndex * 180 + 2;
                        const isLast = stepIndex === project.architecture!.steps.length - 1;
                        return (
                          <g key={step.heading}>
                            <rect
                              x={x}
                              y={12}
                              width={158}
                              height={82}
                              rx={10}
                              style={{
                                fill: 'rgb(var(--card))',
                                stroke: step.accent ? 'rgb(var(--accent))' : 'rgb(var(--line))',
                                strokeWidth: step.accent ? 1.5 : 1.1,
                              }}
                            />
                            <text
                              x={x + 14}
                              y={38}
                              fontSize="12"
                              fontWeight="700"
                              style={{
                                fill: step.accent ? 'rgb(var(--accent))' : 'rgb(var(--ink))',
                              }}
                            >
                              {step.heading}
                            </text>
                            <text
                              x={x + 14}
                              y={59}
                              fontSize="12"
                              style={{
                                fill: step.accent ? 'rgb(var(--ink))' : 'rgb(var(--muted))',
                              }}
                            >
                              {step.lines[0]}
                            </text>
                            <text
                              x={x + 14}
                              y={78}
                              fontSize="12"
                              style={{
                                fill: step.accent ? 'rgb(var(--ink))' : 'rgb(var(--muted))',
                              }}
                            >
                              {step.lines[1]}
                            </text>
                            {!isLast && (
                              <line
                                x1={x + 160}
                                y1={53}
                                x2={x + 176}
                                y2={53}
                                style={{ stroke: 'rgb(var(--accent))', strokeWidth: 1.5 }}
                                markerEnd={`url(#arch-arrow-${project.slug})`}
                              />
                            )}
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                )}

                <dl
                  className={`mt-5 flex-1 ${
                    isWide ? 'grid gap-6 lg:grid-cols-2' : 'space-y-4'
                  }`}
                >
                  <div>
                    <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      Problem
                    </dt>
                    <dd className="mt-1.5 text-sm text-muted sm:text-base">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      What I built
                    </dt>
                    <dd className="mt-1.5 text-sm text-muted sm:text-base">{project.built}</dd>
                  </div>

                  {project.decisions && project.decisions.length > 0 && (
                    <div>
                      <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Decisions
                      </dt>
                      <dd className="mt-1.5">
                        <ul className="space-y-2">
                          {project.decisions.map((decision) => (
                            <li key={decision.slice(0, 24)} className="relative pl-5 text-sm text-muted">
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-accent"
                              />
                              {decision}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                  {project.result && (
                    <div>
                      <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        Result
                      </dt>
                      <dd className="mt-1.5 text-sm text-muted sm:text-base">{project.result}</dd>
                    </div>
                  )}
                  {project.retro && (
                    <div>
                      <dt className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        What I&rsquo;d do differently
                      </dt>
                      <dd className="mt-1.5 text-sm text-muted sm:text-base">{project.retro}</dd>
                    </div>
                  )}
                </dl>

                {project.image && (
                  <img
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    decoding="async"
                    className="mt-6 w-full rounded-xl border border-line"
                  />
                )}

                <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line/70 pt-5">
                  {project.stack.map((tech) => (
                    <li key={tech} className="tag-muted">
                      {tech}
                    </li>
                  ))}
                </ul>

                {(project.links?.live || project.links?.repo) && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-page transition-opacity hover:opacity-90"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        Live
                      </a>
                    )}
                    {project.links.repo && (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2 text-sm font-semibold text-muted transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        <Github size={15} aria-hidden="true" />
                        Code
                      </a>
                    )}
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ul>

      {/* Verified open-source builds with public code */}
      <div className="mt-14 border-t border-line/70 pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Open source
            </p>
            <h3 className="mt-1.5 text-h3 font-bold tracking-tight sm:text-2xl">
              Public repositories
            </h3>
          </div>
          <a
            href="https://github.com/akram1089?tab=repositories&type=source"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            View all on GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {OPEN_SOURCE.map((item) => (
            <li key={item.slug}>
              <article className="card card-hover card-lift flex h-full flex-col border-l-2 border-l-accent/60 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="accent-soft rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold">
                      {item.language}
                    </span>
                    {item.license && (
                      <span className="rounded-full border border-line bg-card-elev px-2.5 py-0.5 font-mono text-xs text-muted">
                        {item.license}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted">Updated {item.updated}</span>
                </div>

                <h4 className="mt-4 text-h3 font-bold tracking-tight">{item.name}</h4>
                <p className="mt-0.5 text-sm font-medium text-accent">{item.subtitle}</p>
                <p className="mt-3 flex-1 text-sm text-muted sm:text-base">{item.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-line/70 pt-4">
                  {item.stack.map((tech) => (
                    <li key={tech} className="tag-muted">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-5">
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-card-elev px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    <Github size={15} aria-hidden="true" />
                    Source code
                    <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {/* Verified merged upstream pull requests */}
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                <GitPullRequest size={13} aria-hidden="true" />
                Upstream contributions
              </p>
              <h3 className="mt-1 text-h3 font-bold tracking-tight">
                Merged pull requests
              </h3>
            </div>
            <p className="font-mono text-xs tabular-nums text-muted">
              {CONTRIBUTIONS.reduce((total, group) => total + group.prs.length, 0)} merged PRs ·{' '}
              {CONTRIBUTIONS.length} repositories
            </p>
          </div>

          <div className="card overflow-hidden">
            <ul className="divide-y divide-line">
              {CONTRIBUTIONS.map((group) => (
                <li
                  key={group.repo}
                  className="grid gap-4 p-5 sm:p-6 md:grid-cols-12 md:items-start md:gap-6"
                >
                  <div className="md:col-span-4">
                    <a
                      href={group.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      <span className="break-all">{group.repo}</span>
                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="shrink-0 text-muted transition-colors group-hover:text-accent"
                      />
                    </a>
                    <p className="mt-1 text-xs text-muted">{group.category}</p>
                    <p className="mt-2 inline-block rounded-full border border-line bg-card-elev px-2 py-0.5 font-mono text-xs tabular-nums text-muted">
                      {group.prs.length} merged {group.prs.length === 1 ? 'PR' : 'PRs'}
                    </p>
                  </div>

                  <ul className="divide-y divide-line/60 md:col-span-8">
                    {group.prs.map((pr) => (
                      <li
                        key={pr.number}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0 sm:flex-nowrap"
                      >
                        <a
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group min-w-0 text-sm text-ink/90 transition-colors hover:text-accent"
                        >
                          <span className="mr-2 font-mono text-xs tabular-nums text-accent">
                            #{pr.number}
                          </span>
                          <span>{pr.title}</span>
                        </a>
                        <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                          {pr.merged}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Projects;

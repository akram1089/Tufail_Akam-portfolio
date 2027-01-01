import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { HERO } from '../../data/content';
import { SITE, SOCIALS } from '../../data/site';

const SOCIAL_ICONS = { GitHub: Github, LinkedIn: Linkedin, X: Twitter } as const;

const Hero: React.FC = () => (
  <section
    id="home"
    className="relative flex min-h-[100svh] items-center justify-center px-4 pb-28 pt-10 sm:px-8 sm:pb-28 sm:pt-12"
  >
    <div className="mx-auto w-full max-w-4xl text-center">
      {/* Portrait with subtle precision dual-ring frame */}
      <div className="rise group relative mx-auto mb-7 h-32 w-32 sm:mb-8 sm:h-44 sm:w-44 md:h-48 md:w-48">
        <div
          aria-hidden="true"
          className="ring-dashed absolute -inset-3.5 rounded-full border border-dashed border-accent/40"
        />
        <div
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-full border border-line/90"
        />
        <picture className="relative block h-full w-full overflow-hidden rounded-full border-2 border-line bg-card shadow-xl shadow-black/25">
          <source type="image/webp" srcSet={SITE.avatarWebpSrcset} sizes={SITE.avatarSizes} />
          <img
            src={SITE.avatar}
            alt={`${SITE.name}, ${SITE.role.toLowerCase()}`}
            width={SITE.avatarSize}
            height={SITE.avatarSize}
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </picture>
      </div>

      {/* Live role badge */}
      <p className="rise mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-line bg-card px-3 py-1.5 font-mono text-[11px] text-muted sm:mb-5 sm:rounded-full sm:px-3.5 sm:text-xs [animation-delay:40ms]">
        <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
          <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="text-ink/90">{HERO.currentRole}</span>
        <span aria-hidden="true" className="hidden text-line sm:inline">
          |
        </span>
        <span className="hidden sm:inline">{SITE.locality}, IN</span>
      </p>

      {/* Name + role in a single h1 */}
      <h1 className="rise [animation-delay:80ms]">
        <span className="inline-block text-display font-extrabold">
          {HERO.name}
          <span className="text-accent">.</span>
        </span>
        <span className="sr-only"> — </span>
        <span className="mt-2.5 block text-lead font-semibold tracking-tight text-ink/90 sm:text-2xl">
          {HERO.role}
        </span>
      </h1>

      <p className="rise mx-auto mt-4 max-w-2xl text-sm text-muted sm:mt-5 sm:text-base [animation-delay:130ms]">
        {HERO.tagline}
      </p>

      {/* Stack chips */}
      <ul className="rise mt-6 flex flex-wrap justify-center gap-2 sm:mt-7 sm:gap-2.5 [animation-delay:180ms]">
        {HERO.stack.map((tech, index) => (
          <li key={tech} className={index >= 6 ? 'chip hidden sm:block' : 'chip'}>
            {tech}
          </li>
        ))}
      </ul>

      {/* Calls to action */}
      <div className="rise mt-7 flex flex-col items-stretch justify-center gap-3 min-[380px]:flex-row min-[380px]:items-center sm:mt-8 [animation-delay:230ms]">
        <a
          href="#projects"
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-5 py-3.5 text-sm font-semibold text-page shadow-sm transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] min-[380px]:flex-1 sm:flex-none sm:px-8 sm:text-base"
        >
          View My Work
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5"
          />
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-line bg-card px-5 py-3.5 text-sm font-semibold text-ink transition-[border-color,color,transform] duration-200 hover:border-accent/60 hover:text-accent active:scale-[0.98] min-[380px]:flex-1 sm:flex-none sm:px-8 sm:text-base"
        >
          <Mail size={17} aria-hidden="true" />
          Get In Touch
        </a>
      </div>

      {/* Elsewhere */}
      <ul className="rise mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 [animation-delay:280ms]">
        {SOCIALS.map((social) => {
          const Icon = SOCIAL_ICONS[social.label];
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={social.label}
                title={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-muted transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:text-accent sm:h-11 sm:w-11"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            </li>
          );
        })}
        <li>
          <a
            href={SITE.resume}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm font-medium text-muted transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/45 hover:text-accent sm:h-11 sm:px-5"
          >
            <Download size={15} aria-hidden="true" />
            Résumé
          </a>
        </li>
      </ul>
    </div>
  </section>
);

export default Hero;

import React, { useEffect, useState } from 'react';
import {
  Braces,
  Briefcase,
  FolderOpen,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from 'lucide-react';
import { SECTIONS, SITE } from '../data/site';
import { useTheme } from '../contexts/ThemeContext';

const ICONS = {
  home: Home,
  user: User,
  code: Braces,
  briefcase: Briefcase,
  folder: FolderOpen,
  mail: Mail,
} as const;

/**
 * Floating navigation. Every item is a real <a href="#section"> so it works
 * without JavaScript and gives crawlers internal links; the active state is a
 * progressive enhancement driven by IntersectionObserver + bottom scroll guard.
 */
const Dock: React.FC = () => {
  const { isLight, toggleTheme } = useTheme();
  const [active, setActive] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-40% 0px -48% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    for (const section of SECTIONS) {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      if (window.scrollY < 120) {
        setActive(SECTIONS[0].id);
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 72;
      if (nearBottom) {
        setActive(SECTIONS[SECTIONS.length - 1].id);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="no-print fixed inset-x-0 bottom-4 z-50 flex justify-center px-2 sm:bottom-6 sm:px-3"
    >
      <ul className="dock-surface flex max-w-full items-center gap-0.5 rounded-full p-1 min-[380px]:p-1.5 sm:gap-1 sm:p-2">
        {SECTIONS.map((section) => {
          const Icon = ICONS[section.icon];
          const isActive = active === section.id;
          return (
            <li key={section.id} className="relative">
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? 'true' : undefined}
                title={section.label}
                className={`group relative flex h-9 items-center justify-center gap-2 rounded-full transition-all duration-300 ease-out min-[380px]:h-10 sm:h-11 ${
                  isActive
                    ? 'w-9 bg-accent text-page min-[380px]:w-10 sm:w-auto sm:px-4'
                    : 'w-9 text-muted hover:bg-ink/[0.06] hover:text-ink min-[380px]:w-10 sm:w-11'
                }`}
              >
                <Icon size={17} aria-hidden="true" className="shrink-0" />
                {isActive && (
                  <span className="hidden text-xs font-semibold tracking-tight sm:inline">
                    {section.label}
                  </span>
                )}
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-card px-2 py-1 text-xs font-medium text-ink opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
                  >
                    {section.label}
                  </span>
                )}
              </a>
            </li>
          );
        })}

        <li aria-hidden="true" className="mx-0.5 h-5 w-px bg-line sm:mx-1" />

        <li className="relative">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
            title={isLight ? 'Dark theme' : 'Light theme'}
            className="group relative flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-ink/[0.06] hover:text-ink min-[380px]:h-10 min-[380px]:w-10 sm:h-11 sm:w-11"
          >
            {isLight ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-card px-2 py-1 text-xs font-medium text-ink opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
            >
              {isLight ? 'Dark' : 'Light'}
            </span>
          </button>
        </li>

        <li className="hidden sm:block">
          <a
            href={SITE.resume}
            className="ml-0.5 mr-1 inline-flex h-11 items-center rounded-full px-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:bg-ink/[0.06] hover:text-accent"
          >
            CV
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Dock;

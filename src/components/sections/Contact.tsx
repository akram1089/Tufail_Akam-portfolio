import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
} from 'lucide-react';
import Section from '../Section';
import { SITE, SOCIALS } from '../../data/site';
import { HERO } from '../../data/content';

const SOCIAL_ICONS = { GitHub: Github, LinkedIn: Linkedin, X: Twitter } as const;

/**
 * Direct mailto + one-click clipboard copy, not a fake form (§3.2).
 */
const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: focus selection isn't needed; mailto link remains clickable.
    }
  };

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Say hello"
      title="Get In Touch"
      intro={`${HERO.status}. Email is the fastest way to reach me — I reply to anything specific.`}
    >
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="card flex h-full min-w-0 flex-col justify-between p-5 sm:p-9 lg:col-span-7">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Email
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="break-all text-h3 font-bold transition-colors hover:text-accent sm:text-2xl"
              >
                {SITE.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-line bg-card-elev px-3 py-1.5 font-mono text-xs font-medium text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-accent" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li>
              <a
                href={SITE.phoneHref}
                className="surface-elev flex items-center gap-3 rounded-xl border border-line p-4 transition-colors hover:border-accent/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg accent-soft">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">Phone</span>
                  <span className="block font-medium text-ink">{SITE.phone}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-elev flex items-center gap-3 rounded-xl border border-line p-4 transition-colors hover:border-accent/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg accent-soft">
                  <MessageCircle size={17} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">WhatsApp</span>
                  <span className="block font-medium text-ink">{SITE.phone}</span>
                </span>
              </a>
            </li>
            <li className="sm:col-span-2">
              <div className="surface-elev flex items-center gap-3 rounded-xl border border-line p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg accent-soft">
                  <MapPin size={17} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">Location</span>
                  <span className="block font-medium text-ink">
                    {SITE.locality}, {SITE.region}, {SITE.countryName} · {SITE.timezone}
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="card h-full min-w-0 p-5 sm:p-8">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Elsewhere
            </h3>
            <ul className="mt-5 space-y-2.5">
              {SOCIALS.map((social) => {
                const Icon = SOCIAL_ICONS[social.label];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="surface-elev group flex items-center gap-3.5 rounded-xl border border-line p-3.5 text-muted transition-colors hover:border-accent/45 hover:text-accent"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-card transition-colors group-hover:border-accent/40">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold text-ink">{social.label}</span>
                        <span className="block truncate font-mono text-xs">{social.handle}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="card flex min-w-0 flex-col items-center gap-5 p-5 text-center sm:p-8 lg:col-span-12 lg:flex-row lg:justify-between lg:text-left">
          <div>
            <p className="font-semibold text-ink">Prefer the short version?</p>
            <p className="mt-0.5 text-sm text-muted">
              Download the CV or start a direct email thread.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={SITE.resume}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-page transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98]"
            >
              <Download size={17} aria-hidden="true" />
              Download Résumé
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card-elev px-6 py-3 font-semibold text-ink transition-colors hover:border-accent/60 hover:text-accent"
            >
              <Mail size={17} aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;

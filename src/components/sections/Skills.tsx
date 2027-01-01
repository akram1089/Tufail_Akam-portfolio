import React from 'react';
import { Cloud, Cpu, Layers, Terminal } from 'lucide-react';
import Section from '../Section';
import { SKILLS } from '../../data/content';

const ICONS = [Terminal, Cpu, Cloud, Layers];

/** Four plain lists in a balanced 2×2 grid — no percentages, no bars, no stars (§3.5). */
const Skills: React.FC = () => (
  <Section
    id="skills"
    index="02"
    eyebrow="What I work with"
    title="Skills"
    intro="Grouped by system boundary, not by a made-up percentage."
  >
    <div className="grid gap-5 md:grid-cols-2">
      {SKILLS.filter((group) => group.items.length > 0).map((group, index) => {
        const Icon = ICONS[index % ICONS.length];
        return (
          <div key={group.title} className="card card-hover card-lift flex min-w-0 flex-col p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-5">
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl accent-soft">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-h3 font-bold">{group.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{group.note}</p>
                </div>
              </div>
              <span className="font-mono text-xs tabular-nums text-muted">
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>

            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="tag-muted text-sm">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  </Section>
);

export default Skills;

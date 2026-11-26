import { useState } from 'react';
import { Code2, BookOpen, Layers3, BrainCircuit, Database, Cloud, Wrench, CheckCircle2, Info } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { EngineeringPractices } from '@/components/EngineeringPractices';
import { cloudHighlight, skills } from '@/data/portfolio';

const categoryIcons = [Code2, BookOpen, Layers3, BrainCircuit, Database, Cloud, Wrench];

export function Skills() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="expertise" className="section-pad relative">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Expertise"
            title="A Growing Toolkit for Building Things That Matter."
            description="Grouped by how each technology is used across coursework, projects, and certifications — without arbitrary skill bars or inflated proficiency ratings."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => {
            const Icon = categoryIcons[i % categoryIcons.length];
            return (
              <Reveal key={group.category} delay={i * 60}>
                <div
                  className={`group h-full rounded-2xl card-surface p-6 transition-all duration-300 hover:border-emerald2-500/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald2-500/5 ${
                    i === skills.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
                  }`}
                  onMouseEnter={() => setHovered(group.category)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <h3 className="flex items-center gap-3 font-semibold text-ink">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300 ${
                        hovered === group.category
                          ? 'border-emerald2-500/60 bg-emerald2-500/15 text-emerald2-300'
                          : 'border-line bg-forest-600 text-emerald2-400'
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-line bg-forest-700/50 px-2.5 py-1 font-mono text-xs text-emerald2-300/90
                          transition-all duration-200 hover:border-emerald2-500/50 hover:text-emerald2-300 hover:bg-forest-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Dedicated Cloud & Infrastructure Highlight */}
        <Reveal delay={180}>
          <div className="mt-10 rounded-2xl border border-emerald2-500/35 bg-gradient-to-br from-forest-700/80 via-forest-800/90 to-forest-900 p-6 sm:p-8 shadow-xl shadow-emerald2-500/5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald2-400">
                  {cloudHighlight.eyebrow}
                </p>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-ink">{cloudHighlight.title}</h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-emerald2-500/40 bg-emerald2-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-emerald2-300">
                <Cloud size={14} />
                AWS &amp; Docker Foundations
              </span>
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">{cloudHighlight.description}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {cloudHighlight.items.map((item) => (
                <div key={item.label} className="rounded-xl border border-line bg-forest-800/60 p-4">
                  <p className="flex items-start gap-2 text-sm font-semibold text-ink">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald2-400" />
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{item.detail}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 flex items-start gap-2 text-xs text-ink-faint">
              <Info size={14} className="mt-0.5 shrink-0 text-emerald2-400/80" />
              {cloudHighlight.scopeNote}
            </p>
          </div>
        </Reveal>

        {/* Compact Engineering & Validation Practices */}
        <Reveal delay={240}>
          <EngineeringPractices />
        </Reveal>
      </div>
    </section>
  );
}

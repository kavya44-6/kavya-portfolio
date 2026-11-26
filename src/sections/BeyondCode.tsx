import { Presentation, Users, Compass, GraduationCap, Palette } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { beyondCodeCards } from '@/data/portfolio';

const cardIcons = {
  communication: Presentation,
  ownership: Users,
  adaptability: Compass,
  learning: GraduationCap,
  design: Palette,
} as const;

export function BeyondCode() {
  return (
    <section id="beyond-code" className="section-pad bg-forest-850/50 border-y border-line/50">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Beyond the Code"
            title="The Skills Behind the Code."
            description="How I approach ownership, communication, parallel learning, and product thinking — backed by real coursework, projects, and design exercises."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {beyondCodeCards.map((card, i) => {
            const Icon = cardIcons[card.id as keyof typeof cardIcons] ?? Presentation;
            const isLastWide = i === beyondCodeCards.length - 1;
            return (
              <Reveal key={card.id} delay={i * 70} className={isLastWide ? 'md:col-span-2 lg:col-span-2' : ''}>
                <div className="group h-full flex flex-col justify-between rounded-2xl card-surface p-6 sm:p-7 transition-all duration-300 hover:border-emerald2-500/40 hover:-translate-y-1">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-forest-600 text-emerald2-400 transition-colors group-hover:border-emerald2-500/50">
                        <Icon size={20} />
                      </span>
                      <span className="rounded-full border border-line bg-forest-800/70 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald2-300">
                        {card.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-ink">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{card.body}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                    {card.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-forest-700/40 px-2.5 py-1 font-mono text-[11px] text-emerald2-300/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

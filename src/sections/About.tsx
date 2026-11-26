import { GraduationCap, MapPin, Code2, Sparkles, Cloud, Lightbulb } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { aboutHighlights, profile, stats } from '@/data/portfolio';
import { useCountUp } from '@/hooks/useCountUp';

function StatItem({ value, decimals, suffix, label }: { value: number; decimals: number; suffix: string; label: string }) {
  const { ref, display } = useCountUp(value, decimals);
  return (
    <div className="rounded-xl card-surface p-5 sm:p-6 text-center transition-all duration-300 hover:border-emerald2-500/40 hover:-translate-y-1">
      <p className="text-3xl sm:text-4xl font-extrabold text-gradient-emerald font-mono">
        <span ref={ref}>
          {display}
          {suffix}
        </span>
      </p>
      <p className="mt-2 text-xs sm:text-sm font-medium uppercase tracking-wider text-ink-soft">{label}</p>
    </div>
  );
}

const highlightIcons = {
  software: Code2,
  aiml: Sparkles,
  cloud: Cloud,
  'problem-solving': Lightbulb,
} as const;

export function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Curious by Nature. Driven by Building. Always Learning."
            description="A third-year Computer Science Engineering student exploring how software systems, applied AI, and cloud fundamentals come together in real applications."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-3 space-y-5">
            <Reveal delay={100}>
              <div className="space-y-4 text-base sm:text-lg leading-relaxed text-ink-soft">
                <p>
                  I work across software development and applied AI/ML because I like understanding how systems
                  operate internally — from REST APIs, databases, and security layers up to computer vision
                  pipelines and user interfaces. Converting rough ideas into functional applications is how I learn
                  best.
                </p>
                <p className="text-sm sm:text-base">
                  Alongside individual and team projects, I actively practice Data Structures and Algorithms,
                  compete in time-constrained coding contests and hackathons, and spend time documenting
                  architectures and preparing technical presentations so design decisions stay clear to everyone
                  involved.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {aboutHighlights.map(({ id, title, body }, i) => {
                const Icon = highlightIcons[id as keyof typeof highlightIcons] ?? Code2;
                return (
                  <Reveal key={id} delay={150 + i * 70}>
                    <div className="group h-full flex flex-col gap-3 rounded-xl card-surface p-5 transition-all duration-300 hover:border-emerald2-500/40 hover:-translate-y-0.5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400 transition-colors group-hover:border-emerald2-500/50">
                          <Icon size={18} />
                        </span>
                        <h3 className="font-semibold text-ink">{title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed text-ink-soft">{body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 90}>
                  <StatItem value={s.value} decimals={s.decimals} suffix={s.suffix} label={s.label} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={360}>
              <div className="rounded-xl card-surface p-5 sm:p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400">
                    <GraduationCap size={17} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-emerald2-400">Education</p>
                    <p className="mt-1 text-sm font-semibold text-ink">{profile.education}</p>
                    <p className="mt-1 text-xs text-ink-soft">
                      {profile.academicYear} · 2024–{profile.gradYear} · CGPA {profile.cgpa}/10
                    </p>
                    <p className="mt-1.5 text-xs text-ink-faint">{profile.hsc}</p>
                  </div>
                </div>
                <div className="border-t border-line pt-3 flex items-center gap-2 text-xs text-ink-soft">
                  <MapPin size={14} className="shrink-0 text-emerald2-400" />
                  {profile.location}
                </div>
              </div>
            </Reveal>

            <Reveal delay={420}>
              <p className="font-mono text-xs leading-relaxed tracking-wide text-ink-faint">
                // Student developer exploring multiple domains —
                <br />
                // grounded in real coursework, projects, and practice.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Trophy, Timer, Users, Rocket, Globe, Zap } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { hackathonActivities } from '@/data/portfolio';

const activityIcons = {
  devpost: Globe,
  unstop: Globe,
  'offline-24h': Timer,
  'coding-24h': Zap,
  collab: Users,
  prototyping: Rocket,
} as const;

export function Hackathons() {
  return (
    <section id="hackathons" className="section-pad">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Hackathons & Technical Competitions"
            title="Building, Experimenting and Learning Beyond the Classroom."
            description="Participation-focused and honestly presented: building under strict deadlines, exploring unfamiliar tools, and collaborating with teams."
          />
        </Reveal>

        <div className="relative mt-14">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-emerald2-500/60 via-emerald2-500/25 to-transparent sm:left-1/2" aria-hidden="true" />
          <div className="space-y-10">
            {hackathonActivities.map(({ id, title, takeaway, body }, i) => {
              const Icon = activityIcons[id as keyof typeof activityIcons] ?? Globe;
              return (
                <Reveal key={id} delay={i * 60}>
                  <div className={`relative flex gap-6 sm:w-1/2 ${i % 2 === 0 ? 'sm:pr-12' : 'sm:ml-auto sm:pl-12'}`}>
                    <span
                      className={`absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-emerald2-500/40 bg-forest-600 text-emerald2-400 z-10
                        sm:left-auto ${i % 2 === 0 ? 'sm:-right-5' : 'sm:-left-5'} transition-all duration-300 hover:glow-emerald`}
                    >
                      <Icon size={17} />
                    </span>
                    <div className="ml-12 sm:ml-0 rounded-xl card-surface p-5 transition-all duration-300 hover:border-emerald2-500/40 hover:-translate-y-0.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-emerald2-400">{takeaway}</p>
                      <h3 className="mt-1 font-semibold text-ink">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{body}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <span className="absolute left-[19px] -bottom-1 h-2.5 w-2.5 rounded-full bg-emerald2-400 animate-pulse-soft sm:left-1/2 sm:-translate-x-[4px]" aria-hidden="true" />
        </div>

        <Reveal delay={200}>
          <p className="mt-12 flex items-center justify-center gap-2 text-center font-mono text-xs text-ink-faint">
            <Trophy size={13} className="text-emerald2-500" />
            // Participation experience only — no awards, finalist positions, or rankings claimed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

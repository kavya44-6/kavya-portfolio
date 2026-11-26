import { ExternalLink, Terminal, Braces } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { links } from '@/data/portfolio';
import { useCountUp } from '@/hooks/useCountUp';

const topics = [
  'Arrays',
  'Strings',
  'Searching',
  'Sorting',
  'Recursion',
  'Data Structures',
  'Algorithms',
  'Logical & Analytical Problem-Solving',
];

const platforms = [
  { name: 'LeetCode', url: links.leetcode },
  { name: 'GeeksforGeeks', url: links.geeksforgeeks },
  { name: 'HackerRank', url: links.hackerrank },
];

function Counter() {
  const { ref, display } = useCountUp(150, 0, 1800);
  return (
    <span ref={ref} className="font-mono text-6xl sm:text-7xl font-extrabold text-gradient-emerald">
      {display}+
    </span>
  );
}

export function ProblemSolving() {
  return (
    <section id="problem-solving" className="section-pad relative overflow-hidden bg-forest-850/50 border-y border-line/50">
      <div className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-emerald2-500/8 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="DSA & Problem Solving"
            title="Logic First. Code Next. Learn Always."
            description="Steady algorithmic practice focused on understanding constraints, tracing edge cases, and writing clean solutions."
          />
        </Reveal>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
          <Reveal delay={100}>
            <div className="rounded-2xl card-surface p-8 sm:p-10">
              <Counter />
              <p className="mt-3 text-base font-medium text-ink">Coding Problems Solved</p>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                Practiced across LeetCode, GeeksforGeeks, HackerRank, and other coding practice platforms to
                strengthen algorithmic reasoning alongside project development.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {platforms.map((p) => (
                  <a
                    key={p.name}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-forest-700/60 px-4 py-2 text-sm font-medium text-ink-soft
                      transition-all duration-200 hover:border-emerald2-500/50 hover:text-emerald2-300 hover:-translate-y-0.5
                      focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
                  >
                    {p.name}
                    <ExternalLink size={13} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div>
              <h3 className="flex items-center gap-3 text-lg font-semibold text-ink">
                <Braces size={19} className="text-emerald2-400" />
                Focus areas
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {topics.map((t, i) => (
                  <Reveal key={t} delay={i * 50}>
                    <span className="inline-block rounded-full border border-line bg-forest-800/70 px-4 py-2 text-sm text-ink-soft transition-colors hover:border-emerald2-500/40 hover:text-emerald2-300">
                      {t}
                    </span>
                  </Reveal>
                ))}
              </div>
              <div className="mt-8 rounded-xl border border-line bg-forest-900/70 p-5 font-mono text-xs leading-relaxed text-emerald2-300/80">
                <p className="flex items-center gap-2 text-ink-faint">
                  <Terminal size={13} />
                  problem_solving_loop.txt
                </p>
                <p className="mt-3">while (learning) {'{'}</p>
                <p className="pl-4">analyze(constraints);</p>
                <p className="pl-4">solve(next_problem);</p>
                <p className="pl-4">refine(time_and_space);</p>
                <p>{'}'} <span className="animate-blink">▌</span></p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

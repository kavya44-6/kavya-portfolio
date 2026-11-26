import { Github, Linkedin, Mail, FileDown, ArrowRight } from 'lucide-react';
import { profile, links } from '@/data/portfolio';
import { HeroVisual } from '@/components/HeroVisual';
import { downloadResume } from '@/utils/resume';

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden bg-grid">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-emerald2-500/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-forest-400/20 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto flex max-w-7xl2 flex-col items-center gap-14 px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 lg:pt-40 pb-20 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-28">
        <div className="max-w-2xl text-center lg:text-left">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-forest-800/70 px-4 py-1.5 font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-emerald2-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald2-400 animate-pulse-soft" />
              {profile.location}
            </span>
          </div>

          <h1
            className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight animate-fade-up"
            style={{ animationDelay: '100ms' }}
          >
            <span className="text-gradient-emerald">KAVYA V R</span>
          </h1>

          <h2
            className="mt-5 text-xl sm:text-2xl lg:text-[1.7rem] font-semibold leading-[1.3] text-ink animate-fade-up"
            style={{ animationDelay: '180ms' }}
          >
            {profile.heroTitle}
            <span className="mt-1.5 block text-base sm:text-lg font-medium text-emerald2-300/90">
              {profile.tagline}
            </span>
          </h2>

          <p
            className="mt-5 text-base sm:text-lg leading-relaxed text-ink-soft animate-fade-up"
            style={{ animationDelay: '260ms' }}
          >
            {profile.intro}
          </p>

          <div
            className="mt-6 flex flex-wrap justify-center lg:justify-start gap-x-3 gap-y-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-emerald2-300/90 animate-fade-up"
            style={{ animationDelay: '340ms' }}
          >
            {profile.identityLabels.map((label, i) => (
              <span key={label} className="flex items-center gap-3">
                {i > 0 && <span className="hidden sm:inline text-emerald2-500/40" aria-hidden="true">•</span>}
                {label}
              </span>
            ))}
          </div>

          <div
            className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-up"
            style={{ animationDelay: '420ms' }}
          >
            <button
              onClick={() => scrollTo('projects')}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald2-500 px-7 py-3.5 text-sm font-semibold text-forest-900
                transition-all duration-200 hover:bg-emerald2-400 hover:shadow-xl hover:shadow-emerald2-500/25 hover:-translate-y-0.5
                focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-300"
            >
              Explore My Work
              <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => downloadResume(links.resume, 'Kavya_V_R_Resume.pdf')}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-line bg-forest-800/60 px-7 py-3.5 text-sm font-semibold text-ink
                transition-all duration-200 hover:border-emerald2-500/50 hover:bg-forest-600 hover:-translate-y-0.5
                focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
            >
              <FileDown size={17} />
              Download Resume
            </button>
          </div>

          <div
            className="mt-9 flex items-center justify-center lg:justify-start gap-3 animate-fade-up"
            style={{ animationDelay: '500ms' }}
          >
            {[
              { icon: Github, href: links.github, label: 'GitHub' },
              { icon: Linkedin, href: links.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: links.email, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-forest-800/60 text-ink-soft
                  transition-all duration-200 hover:text-emerald2-400 hover:border-emerald2-500/50 hover:-translate-y-0.5 hover:glow-emerald
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <div className="animate-fade-up lg:animate-none" style={{ animationDelay: '300ms' }}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

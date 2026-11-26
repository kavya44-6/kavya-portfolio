import { useState } from 'react';
import { ArrowUpRight, Cpu, Info, Layers, Users, User } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { CaseStudyModal } from '@/projects/CaseStudyModal';
import { OriginXArt, NestIQArt } from '@/projects/ProjectArt';
import { originx, nestiq, implementedFeatures } from '@/data/caseStudies';
import type { MetaCase } from '@/data/caseTypes';

type ProjectCardProps = {
  study: MetaCase;
  art: React.ReactNode;
  reverse?: boolean;
  onOpen: () => void;
  children?: React.ReactNode;
};

function ProjectCard({ study, art, reverse, onOpen, children }: ProjectCardProps) {
  const isTeam = study.projectType.toLowerCase().includes('team');
  return (
    <article
      className={`group grid gap-8 lg:grid-cols-2 lg:gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}
    >
      {/* Artwork */}
      <div className="relative overflow-hidden rounded-2xl border border-line shadow-2xl shadow-black/30 transition-all duration-500 group-hover:border-emerald2-500/40 group-hover:shadow-emerald2-500/10">
        <div className="aspect-[560/300] w-full transition-transform duration-700 group-hover:scale-[1.02]">
          {art}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent" aria-hidden="true" />
        <span className="absolute left-4 top-4 rounded-md border border-line bg-forest-950/80 px-2.5 py-1 font-mono text-[11px] tracking-widest text-emerald2-300">
          PROJECT {study.index}
        </span>
        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-md border border-line bg-forest-950/80 px-2.5 py-1 font-mono text-[11px] text-ink-soft">
          {isTeam ? <Users size={12} className="text-emerald2-400" /> : <User size={12} className="text-emerald2-400" />}
          {study.projectType}
        </span>
      </div>

      {/* Content */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald2-400">{study.category}</p>
        <h3 className="mt-3 text-2xl sm:text-3xl font-bold text-ink">
          {study.title}{' '}
          <span className="text-ink-soft font-medium text-lg sm:text-xl block sm:inline">— {study.subtitle}</span>
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald2-500/30 bg-emerald2-500/10 px-3 py-1 text-xs font-medium text-emerald2-300">
            {study.role}
          </span>
        </div>
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft">{study.overview}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {study.stack.slice(0, 7).map((tech) => (
            <span key={tech} className="rounded-md border border-line bg-forest-700/50 px-2 py-1 font-mono text-[11px] text-emerald2-300/90">
              {tech}
            </span>
          ))}
          {study.stack.length > 7 && (
            <span className="rounded-md border border-line bg-forest-700/50 px-2 py-1 font-mono text-[11px] text-ink-faint">
              +{study.stack.length - 7} more
            </span>
          )}
        </div>

        {children}

        <button
          onClick={onOpen}
          className="mt-6 group/btn inline-flex items-center gap-2 rounded-xl border border-emerald2-500/40 bg-emerald2-500/10 px-5 py-3 text-sm font-semibold text-emerald2-300
            transition-all duration-200 hover:bg-emerald2-500 hover:text-forest-900 hover:shadow-lg hover:shadow-emerald2-500/25
            focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
        >
          <Cpu size={16} />
          Read Case Study
          <ArrowUpRight size={16} className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}

const originxScopePoints = [
  '16 frames sampled per video with OpenCV handling & face preprocessing',
  'Frozen pretrained ViT-Base feature extractor (backbone not fine-tuned)',
  'Trained BiGRU temporal classifier with masked attention across 720 videos',
  'Validation decision threshold tuned to 0.410; served via Flask backend',
];

export function Projects() {
  const [activeStudy, setActiveStudy] = useState<MetaCase | null>(null);

  return (
    <section id="projects" className="section-pad relative bg-forest-850/50 border-y border-line/50">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Featured Projects"
            title="Two complementary builds: collaborative AI/ML and solo full-stack engineering."
            description="OriginX showcases team-based deep-learning integration, while NestIQ demonstrates independent end-to-end full-stack engineering and applied AI — each presented with honest scope and full architectural case studies."
          />
        </Reveal>

        <div className="mt-16 space-y-24 lg:space-y-32">
          <Reveal>
            <ProjectCard study={originx} art={<OriginXArt />} onOpen={() => setActiveStudy(originx)}>
              <div className="mt-6 rounded-xl border border-line bg-forest-800/60 p-5">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald2-400">
                  <Layers size={13} />
                  My individual video-module scope
                </p>
                <ul className="mt-3 space-y-2">
                  {originxScopePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald2-500" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-start gap-2 text-xs text-ink-faint">
                  <Info size={14} className="mt-0.5 shrink-0 text-emerald2-400/80" />
                  Image and audio detection modules were developed by teammates; my work covered the video pipeline and Flask integration.
                </p>
              </div>
            </ProjectCard>
          </Reveal>

          <Reveal>
            <ProjectCard
              study={nestiq}
              art={<NestIQArt />}
              reverse
              onOpen={() => setActiveStudy(nestiq)}
            >
              <div className="mt-6 rounded-xl border border-line bg-forest-800/60 p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-emerald2-400">Implemented capabilities</p>
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {implementedFeatures.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs leading-relaxed text-ink-soft">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald2-500" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 flex items-start gap-2 text-xs text-ink-faint">
                  <Info size={14} className="mt-0.5 shrink-0 text-amber-400/80" />
                  Prototype note: Rent prediction uses a synthetic dataset of 500 Tamil Nadu records (not validated real-world estimates), and the platform is run locally without cloud hosting.
                </p>
              </div>
            </ProjectCard>
          </Reveal>
        </div>
      </div>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
}

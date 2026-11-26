import { UserCheck, Users, Layers, Quote, BookOpen, Info } from 'lucide-react';
import type { MetaCase } from '@/data/caseTypes';
import { Modal } from '@/components/Modal';
import { FlowDiagram } from '@/components/FlowDiagram';

type CaseStudyModalProps = {
  study: MetaCase | null;
  onClose: () => void;
};

function BlockTitle({ children }: { children: string }) {
  return (
    <h4 className="flex items-center gap-2.5 text-lg font-bold text-ink">
      <span className="h-4 w-1 rounded-full bg-emerald2-500" aria-hidden="true" />
      {children}
    </h4>
  );
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  if (!study) return null;
  return (
    <Modal
      open={Boolean(study)}
      onClose={onClose}
      title={
        <>
          {study.title} <span className="text-ink-soft font-medium">— {study.subtitle}</span>
        </>
      }
      subtitle={`Project ${study.index} · ${study.projectType} · ${study.role}`}
    >
      <div className="space-y-12">
        {/* Overview + stack */}
        <section>
          <p className="text-base leading-relaxed text-ink-soft">{study.overview}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-forest-700/60 px-2.5 py-1 font-mono text-xs text-emerald2-300"
              >
                {tech}
              </span>
            ))}
          </div>
          {study.transparencyNote && (
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-xs leading-relaxed text-ink-soft">
              <Info size={15} className="mt-0.5 shrink-0 text-amber-300" />
              <span>{study.transparencyNote}</span>
            </div>
          )}
        </section>

        {/* Problem */}
        <section>
          <BlockTitle>{study.problem.title}</BlockTitle>
          <div className="mt-4 space-y-3">
            {study.problem.body.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink-soft">{p}</p>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section>
          <BlockTitle>{study.architecture.title}</BlockTitle>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{study.architecture.body}</p>
          <div className="mt-6 rounded-xl border border-line bg-forest-800/60 p-5 sm:p-6">
            <FlowDiagram steps={study.architecture.steps} />
          </div>
        </section>

        {/* Pipeline / workflow */}
        <section>
          <BlockTitle>{study.videoPipeline.title}</BlockTitle>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">{study.videoPipeline.body}</p>
          <div className="mt-6 rounded-xl border border-line bg-forest-800/60 p-5 sm:p-6">
            <FlowDiagram steps={study.videoPipeline.steps} />
          </div>
        </section>

        {/* Tech decisions */}
        <section>
          <BlockTitle>{study.techDecisions.title}</BlockTitle>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {study.techDecisions.items.map((d) => (
              <div key={d.title} className="rounded-xl card-surface p-5">
                <h5 className="flex items-start gap-2 font-semibold text-ink">
                  <Layers size={16} className="mt-1 shrink-0 text-emerald2-400" />
                  {d.title}
                </h5>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Explainability / AI */}
        <section>
          <BlockTitle>{study.explainability.title}</BlockTitle>
          <div className="mt-4 space-y-3">
            {study.explainability.body.map((p, i) => (
              <p key={i} className="text-sm leading-relaxed text-ink-soft">{p}</p>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section>
          <BlockTitle>{study.challenges.title}</BlockTitle>
          <ul className="mt-4 space-y-3">
            {study.challenges.items.map((c, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                <Quote size={14} className="mt-1 shrink-0 text-emerald2-500" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        {/* Learnings */}
        <section>
          <BlockTitle>{study.learnings.title}</BlockTitle>
          <ul className="mt-4 space-y-3">
            {study.learnings.items.map((l, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
                <BookOpen size={14} className="mt-1 shrink-0 text-emerald2-400" />
                {l}
              </li>
            ))}
          </ul>
        </section>

        {/* Contributions */}
        <section>
          <BlockTitle>Contribution &amp; Scope</BlockTitle>
          <div className="mt-5 space-y-4">
            {study.contributions.map((c, i) => {
              const isTeam = c.title.startsWith('Team');
              return (
                <div
                  key={i}
                  className={`rounded-xl p-5 border transition-colors ${
                    isTeam
                      ? 'border-amber-400/30 bg-amber-400/5'
                      : 'card-surface border-emerald2-500/25'
                  }`}
                >
                  <h5 className={`flex items-center gap-2 font-semibold ${isTeam ? 'text-amber-300' : 'text-emerald2-300'}`}>
                    {isTeam ? <Users size={16} /> : <UserCheck size={16} />}
                    {c.title}
                  </h5>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.body}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-5 rounded-lg border border-line bg-forest-800/60 p-4 font-mono text-xs leading-relaxed text-ink-faint">
            // Visuals use custom architectural SVG illustrations —
            <br />
            // optional screenshot slots are reserved in the central config.
          </p>
        </section>
      </div>
    </Modal>
  );
}

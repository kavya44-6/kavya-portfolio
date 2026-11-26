import { BadgeCheck, ShieldCheck, Award, ExternalLink } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { credentials } from '@/data/portfolio';

export function Credentials() {
  return (
    <section id="credentials" className="section-pad">
      <div className="mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Credentials"
            title="Verified credentials, honestly presented."
            description="Official verification links to AWS Credly and LinkedIn Learning credential pages."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {credentials.map((cred, i) => (
            <Reveal key={cred.id} delay={i * 100}>
              <div
                className={`relative h-full flex flex-col justify-between rounded-2xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1
                  ${
                    cred.featured
                      ? 'border-2 border-emerald2-500/50 bg-gradient-to-br from-forest-600 via-forest-700 to-forest-800 shadow-xl shadow-emerald2-500/10 md:scale-[1.03]'
                      : 'card-surface hover:border-emerald2-500/40'
                  }`}
              >
                <div>
                  {cred.featured && (
                    <span className="absolute -top-3 left-6 rounded-full bg-emerald2-500 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-forest-900">
                      Flagship
                    </span>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${
                        cred.featured
                          ? 'border-emerald2-500/50 bg-emerald2-500/15 text-emerald2-300 glow-emerald'
                          : 'border-line bg-forest-600 text-emerald2-400'
                      }`}
                    >
                      {cred.featured ? <ShieldCheck size={22} /> : <BadgeCheck size={20} />}
                    </span>
                    <span className="font-mono text-xs text-ink-faint">{cred.id}</span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold leading-snug text-ink">{cred.title}</h3>
                  <p className="mt-1.5 text-sm font-medium text-emerald2-300/90">{cred.issuer}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">{cred.summary}</p>
                </div>

                <div>
                  <div className="mt-4 space-y-1 font-mono text-xs text-ink-faint">
                    <p>Issued · {cred.issued}</p>
                    {cred.expiration && <p>Valid through · {cred.expiration}</p>}
                  </div>

                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500 ${
                      cred.featured
                        ? 'bg-emerald2-500 text-forest-900 hover:bg-emerald2-400 hover:shadow-lg hover:shadow-emerald2-500/25'
                        : 'border border-line bg-forest-700/60 text-ink hover:border-emerald2-500/50 hover:text-emerald2-300'
                    }`}
                  >
                    <Award size={15} />
                    Verify Credential
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

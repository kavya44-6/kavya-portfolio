import { Mail, Linkedin, Github, FileDown, Send, MapPin } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { contactOpenTo, links, profile } from '@/data/portfolio';
import { downloadResume } from '@/utils/resume';

export function Contact() {
  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-forest-850/50 border-t border-line/50">
      <div className="pointer-events-none absolute left-1/2 bottom-0 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-emerald2-500/8 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl2">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect, Collaborate and Build Something Meaningful."
            description="I'm always interested in exploring new technologies, building useful projects, participating in technical challenges, and connecting with people who enjoy solving interesting problems."
            align="center"
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl card-surface p-7 sm:p-10">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-emerald2-400">
              Open to opportunities &amp; collaboration
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {contactOpenTo.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-forest-800/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={links.email}
                className="group flex items-center gap-3.5 rounded-xl border border-line bg-forest-800/60 px-5 py-4 transition-all duration-200 hover:border-emerald2-500/50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400 group-hover:bg-emerald2-500/15">
                  <Mail size={17} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-mono uppercase tracking-widest text-ink-faint">Email</span>
                  <span className="block truncate text-sm font-medium text-ink">{links.emailLabel}</span>
                </span>
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-line bg-forest-800/60 px-5 py-4 transition-all duration-200 hover:border-emerald2-500/50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400 group-hover:bg-emerald2-500/15">
                  <Linkedin size={17} />
                </span>
                <span>
                  <span className="block text-xs font-mono uppercase tracking-widest text-ink-faint">LinkedIn</span>
                  <span className="block text-sm font-medium text-ink">Connect with me</span>
                </span>
              </a>

              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-line bg-forest-800/60 px-5 py-4 transition-all duration-200 hover:border-emerald2-500/50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400 group-hover:bg-emerald2-500/15">
                  <Github size={17} />
                </span>
                <span>
                  <span className="block text-xs font-mono uppercase tracking-widest text-ink-faint">GitHub</span>
                  <span className="block text-sm font-medium text-ink">See my code</span>
                </span>
              </a>

              <button
                onClick={() => downloadResume(links.resume, 'Kavya_V_R_Resume.pdf')}
                className="group flex items-center gap-3.5 rounded-xl border border-line bg-forest-800/60 px-5 py-4 text-left transition-all duration-200 hover:border-emerald2-500/50 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 border border-line text-emerald2-400 group-hover:bg-emerald2-500/15">
                  <FileDown size={17} />
                </span>
                <span>
                  <span className="block text-xs font-mono uppercase tracking-widest text-ink-faint">Resume</span>
                  <span className="block text-sm font-medium text-ink">Download PDF</span>
                </span>
              </button>
            </div>

            <a
              href={links.email}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald2-500 px-7 py-3.5 text-sm font-semibold text-forest-900
                transition-all duration-200 hover:bg-emerald2-400 hover:shadow-xl hover:shadow-emerald2-500/25 hover:-translate-y-0.5
                focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-300"
            >
              <Send size={16} />
              Send a Message
            </a>

            <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-ink-faint">
              <MapPin size={13} className="text-emerald2-500" />
              {profile.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { links, navSections, profile } from '@/data/portfolio';
import { downloadResume } from '@/utils/resume';

export function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-forest-900/90 backdrop-blur-md border-b border-line shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl2 items-center justify-between px-5 sm:px-8 lg:px-12 py-4">
        <button
          onClick={() => goTo('home')}
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500 rounded-lg"
          aria-label="Go to home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 border border-line font-mono text-sm font-semibold text-emerald2-400 group-hover:border-emerald2-500/50 transition-colors">
            {profile.initials}
          </span>
          <span className="hidden sm:block text-sm font-semibold tracking-wide text-ink">
            {profile.name}
            <span className="block text-[11px] font-mono text-ink-faint tracking-widest uppercase">
              {profile.brandRole}
            </span>
          </span>
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {navSections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => goTo(s.id)}
                className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500 ${
                  active === s.id ? 'text-emerald2-400' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {s.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-emerald2-500 transition-all duration-300 ${
                    active === s.id ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => downloadResume(links.resume, 'Kavya_V_R_Resume.pdf')}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-emerald2-500 px-4 py-2 text-sm font-semibold text-forest-900
              transition-all duration-200 hover:bg-emerald2-400 hover:shadow-lg hover:shadow-emerald2-500/25
              focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-300"
          >
            <FileDown size={16} />
            Resume
          </button>
          <button
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink
              hover:bg-forest-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out border-b border-line bg-forest-900/95 backdrop-blur-md ${
          open ? 'max-h-[30rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="space-y-1 px-5 pb-5 pt-2">
          {navSections.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => goTo(s.id)}
                className={`w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  active === s.id ? 'bg-forest-600 text-emerald2-400' : 'text-ink-soft hover:bg-forest-800 hover:text-ink'
                }`}
              >
                {s.label}
              </button>
            </li>
          ))}
          <li className="pt-2">
            <button
              onClick={() => {
                setOpen(false);
                downloadResume(links.resume, 'Kavya_V_R_Resume.pdf');
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald2-500 px-4 py-2.5 text-sm font-semibold text-forest-900 hover:bg-emerald2-400"
            >
              <FileDown size={16} />
              Download Resume
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

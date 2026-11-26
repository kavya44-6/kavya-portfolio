import { Heart, Code2 } from 'lucide-react';
import { profile } from '@/data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-forest-950">
      <div className="mx-auto flex max-w-7xl2 flex-col items-center gap-4 px-5 sm:px-8 lg:px-12 py-10 sm:flex-row sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-ink-soft">
          <Code2 size={15} className="text-emerald2-500" />
          Designed and developed by {profile.name}.
        </p>
        <p className="flex items-center gap-2.5 font-mono text-xs text-ink-faint">
          <span className="h-2 w-2 rounded-full bg-emerald2-400 animate-pulse-soft" aria-hidden="true" />
          © {year} · Built with React & care
          <Heart size={12} className="text-emerald2-500" aria-hidden="true" />
        </p>
      </div>
    </footer>
  );
}

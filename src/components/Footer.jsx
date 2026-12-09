import { ArrowUp, Terminal } from 'lucide-react';
import { profileData } from '../data';
import { scrollToSection } from '../utils/links';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#040714]/90 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300">
            <Terminal className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display font-semibold text-slate-100 text-sm">
              {profileData.name}
            </p>
            <p className="text-xs text-slate-400">{profileData.tagline}</p>
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center">
          &copy; {year} {profileData.name}. Built with React &amp; Tailwind CSS.
        </p>

        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 hover:border-sky-400/50 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
          <span>Top</span>
        </button>
      </div>
    </footer>
  );
}

import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, Info, ShieldCheck, X } from 'lucide-react';
import { isValidConfiguredUrl } from '../utils/links';

export default function ProjectModal({ project, onClose, onUnconfiguredLink }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!project) return null;

  const hasGithub = isValidConfiguredUrl(project.githubUrl);
  const hasDemo = isValidConfiguredUrl(project.demoUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-sky-400/30 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-sky-500/15 text-sky-300 border border-sky-500/30">
              {project.category}
            </span>
            <h3 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-slate-50">
              {project.title}
            </h3>
            <p className="text-sm font-mono text-purple-300">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white hover:border-sky-400/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-slate-300 leading-relaxed">{project.description}</p>

        {/* Specialized Samarthya Showcase breakdown */}
        {project.showcaseDetails ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-sky-300 flex items-center gap-2">
                <Info className="w-4 h-4" aria-hidden="true" />
                Overall Product Context
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.showcaseDetails.overallProduct}
              </p>
            </div>

            <div className="rounded-2xl bg-sky-500/8 border border-sky-500/25 p-4 space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-wider text-purple-300 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                My Verified R&amp;D &amp; Audit Contributions
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                {project.showcaseDetails.myContributions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-slate-400 italic leading-relaxed">
              {project.showcaseDetails.disclaimer}
            </p>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-wider text-sky-300">
              Project Scope &amp; Highlights
            </p>
            <ul className="space-y-2 text-sm text-slate-200">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech tags */}
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
            Technologies &amp; Focus Areas
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-xl text-xs font-mono bg-slate-900 border border-slate-700 text-sky-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
          {hasDemo ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 transition-all"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>{project.isShowcaseFeatured ? 'Visit Samarthya Reference' : 'Open Live Demo'}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onUnconfiguredLink(
                  `${project.title} Demo`,
                  'Add demoUrl in src/data/projects.js once deployed.'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-sky-400/50 transition-colors cursor-pointer"
            >
              <ExternalLink className="w-4 h-4 text-sky-400" aria-hidden="true" />
              <span>Demo Link (Configurable)</span>
            </button>
          )}

          {hasGithub ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-100 bg-slate-900 border border-slate-700 hover:border-sky-400/50 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onUnconfiguredLink(
                  `${project.title} Repository`,
                  'Add githubUrl in src/data/projects.js when ready.'
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-slate-900 border border-slate-700 hover:border-sky-400/50 transition-colors cursor-pointer"
            >
              <Github className="w-4 h-4 text-slate-300" aria-hidden="true" />
              <span>GitHub (Configurable)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

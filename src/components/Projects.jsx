import { useState } from 'react';
import { ExternalLink, Eye, FolderGit2, Github, Layers, Sparkles } from 'lucide-react';
import { projectsData } from '../data';
import { useReveal } from '../hooks/useReveal';
import { isValidConfiguredUrl } from '../utils/links';
import SectionHeader from './SectionHeader';
import ProjectModal from './ProjectModal';

function ProjectVisualThumbnail({ project }) {
  if (isValidConfiguredUrl(project.screenshotUrl)) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.title} screenshot`}
        className="w-full h-44 object-cover rounded-2xl border border-slate-800"
        loading="lazy"
      />
    );
  }

  const themeGradient =
    project.visualTheme === 'purple'
      ? 'from-indigo-500/25 via-purple-500/20 to-fuchsia-500/15 border-purple-400/25'
      : project.visualTheme === 'cyan-purple'
      ? 'from-cyan-500/25 via-sky-500/15 to-purple-500/25 border-cyan-400/25'
      : 'from-sky-500/25 via-blue-500/20 to-indigo-500/15 border-sky-400/25';

  return (
    <div
      className={`relative h-44 rounded-2xl border bg-gradient-to-br ${themeGradient} p-4 flex flex-col justify-between overflow-hidden`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-grid-pattern opacity-45 pointer-events-none"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#050816]/80 border border-slate-700/70 text-[11px] font-mono text-slate-200">
          <Layers className="w-3 h-3 text-sky-400" aria-hidden="true" />
          {project.category}
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-slate-500/70" />
          <span className="w-2 h-2 rounded-full bg-slate-500/70" />
          <span className="w-2 h-2 rounded-full bg-sky-400/80" />
        </span>
      </div>

      {/* Stylized wireframe preview */}
      <div className="relative space-y-2 my-auto pt-2" aria-hidden="true">
        <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
        <div className="h-2 w-1/2 rounded-full bg-white/10" />
        <div className="grid grid-cols-3 gap-2 pt-2">
          <div className="h-9 rounded-lg bg-[#050816]/60 border border-white/10" />
          <div className="h-9 rounded-lg bg-[#050816]/60 border border-white/10" />
          <div className="h-9 rounded-lg bg-[#050816]/60 border border-white/10" />
        </div>
      </div>

      <p className="relative text-[11px] font-mono text-sky-200/90 truncate">
        {project.previewLabel}
      </p>
    </div>
  );
}

export default function Projects({ onUnconfiguredLink }) {
  const [activeProject, setActiveProject] = useState(null);
  const { ref, isVisible } = useReveal();

  const handleLinkClick = (e, url, label, projectTitle) => {
    if (!isValidConfiguredUrl(url)) {
      e.preventDefault();
      onUnconfiguredLink(
        `${projectTitle} — ${label}`,
        `Add the verified ${label} URL in src/data/projects.js when ready.`
      );
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Featured Projects"
          title="Selected Builds & R&D Exposure"
          subtitle="Full stack engineering, academic AI/ML analytics, and transparent industry research exposure — all structured in editable project data."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => {
            const hasGithub = isValidConfiguredUrl(project.githubUrl);
            const hasDemo = isValidConfiguredUrl(project.demoUrl);

            return (
              <article
                key={project.id}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <ProjectVisualThumbnail project={project} />

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-mono text-purple-300 bg-purple-500/12 border border-purple-500/25 px-2.5 py-0.5 rounded-full">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-50 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-sky-300">{project.subtitle}</p>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Key verified highlights */}
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technology / Area tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900/90 border border-slate-700/80 text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2.5">
                  {project.isShowcaseFeatured ? (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-purple-600 hover:from-sky-400 hover:to-purple-500 shadow-md shadow-sky-500/20 transition-all cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>View Samarthya Showcase</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-sky-200 bg-sky-500/12 hover:bg-sky-500/20 border border-sky-500/30 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  )}

                  <a
                    href={hasGithub ? project.githubUrl : '#projects'}
                    target={hasGithub ? '_blank' : undefined}
                    rel={hasGithub ? 'noopener noreferrer' : undefined}
                    onClick={(e) =>
                      handleLinkClick(e, project.githubUrl, 'GitHub Repository', project.title)
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-colors"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <Github className="w-4 h-4 text-slate-300" aria-hidden="true" />
                    <span>Code</span>
                  </a>

                  {!project.isShowcaseFeatured && (
                    <a
                      href={hasDemo ? project.demoUrl : '#projects'}
                      target={hasDemo ? '_blank' : undefined}
                      rel={hasDemo ? 'noopener noreferrer' : undefined}
                      onClick={(e) =>
                        handleLinkClick(e, project.demoUrl, 'Live Demo', project.title)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 transition-colors"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink className="w-4 h-4 text-sky-400" aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 glass-card rounded-2xl p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
          <div className="flex items-center gap-2.5">
            <FolderGit2 className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span>
              All project descriptions, screenshots, and links are managed cleanly in{' '}
              <code className="text-sky-300 font-mono">src/data/projects.js</code>.
            </span>
          </div>
        </div>
      </div>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
          onUnconfiguredLink={onUnconfiguredLink}
        />
      )}
    </section>
  );
}

import { Briefcase, Calendar, CheckCircle2, ExternalLink, MapPin } from 'lucide-react';
import { experienceData } from '../data';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Experience"
          title="Internship & Practical Industry Work"
          subtitle="Verified practical exposure with editable dates and confirmed role metadata."
        />

        <div className="relative pl-6 sm:pl-8 border-l-2 border-purple-500/35 space-y-8">
          {experienceData.map((exp) => (
            <article
              key={exp.id}
              className="relative glass-card glass-card-hover rounded-3xl p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[#050816] border-2 border-purple-400 shadow-[0_0_12px_rgba(168,85,247,0.65)]"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/12 border border-sky-500/30 text-sky-300 text-xs font-mono">
                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{exp.role}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-50">
                    {exp.organization}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">{exp.roleNote}</p>
                </div>

                <div className="space-y-1.5 text-sm font-mono text-slate-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-slate-300 leading-relaxed">{exp.summary}</p>

              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <p className="text-xs font-mono uppercase tracking-wider text-sky-300 mb-3.5">
                  Verified Work &amp; Learning Exposure
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {exp.verifiedResponsibilities.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl bg-slate-900/75 border border-slate-800/90 px-3.5 py-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sky-400 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {exp.relatedReference?.url && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800/60">
                  <span className="text-xs font-mono text-slate-400">
                    Editable details in <code className="text-sky-300">src/data/experience.js</code>
                  </span>
                  <a
                    href={exp.relatedReference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors"
                  >
                    <span>{exp.relatedReference.label}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

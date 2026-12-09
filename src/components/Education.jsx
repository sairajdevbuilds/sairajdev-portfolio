import { BookOpen, GraduationCap, MapPin, CalendarClock } from 'lucide-react';
import { educationData } from '../data';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Grounded in Artificial Intelligence & Machine Learning studies, with editable academic metadata ready for updates."
        />

        <div className="relative pl-6 sm:pl-8 border-l-2 border-sky-500/30 space-y-8">
          {educationData.map((edu) => (
            <article
              key={edu.id}
              className="relative glass-card glass-card-hover rounded-3xl p-6 sm:p-8"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[#050816] border-2 border-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.6)]"
              />

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-mono">
                    <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{edu.status}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
                    {edu.program}
                  </h3>
                  <p className="text-sky-300 font-medium text-base">{edu.institution}</p>
                </div>

                <div className="space-y-1.5 text-sm text-slate-300 font-mono">
                  <div className="flex items-center gap-2">
                    <CalendarClock className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                    <span>{edu.semester}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-slate-300 leading-relaxed">{edu.description}</p>

              <div className="mt-6 pt-5 border-t border-slate-800/80">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <BookOpen className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  Core Academic &amp; Technical Focus
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-xl text-xs sm:text-sm bg-slate-900/90 border border-slate-700/80 text-slate-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {edu.editableFieldsNote && (
                <p className="mt-4 text-xs font-mono text-slate-400">
                  Tip: {edu.editableFieldsNote}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

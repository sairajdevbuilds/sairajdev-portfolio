import { Award, BookOpen, ExternalLink, FolderKanban, Music, Presentation, Trophy, Zap } from 'lucide-react';
import { activitiesData, certificationsData } from '../data';
import { useReveal } from '../hooks/useReveal';
import { isValidConfiguredUrl } from '../utils/links';
import SectionHeader from './SectionHeader';

const ACTIVITY_ICONS = {
  'academic-projects': FolderKanban,
  'technical-presentations': Presentation,
  'hackathon-participation': Zap,
  'technical-learning': BookOpen,
  cricket: Trophy,
  'musical-instruments': Music,
};

export default function Achievements({ onUnconfiguredLink }) {
  const { ref, isVisible } = useReveal();

  return (
    <section id="achievements" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Achievements & Activities"
          title="Projects, Presentations & Personal Pursuits"
          subtitle="Balancing technical exploration, academic presentations, and creative discipline beyond code."
        />

        {/* Activities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {activitiesData.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.id] || Award;
            return (
              <article
                key={activity.id}
                className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 border border-sky-400/25 flex items-center justify-center text-sky-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                        activity.isEditablePlaceholder
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : 'bg-sky-500/12 text-sky-300 border-sky-500/25'
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-purple-300">
                      {activity.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-50 mt-0.5">
                      {activity.title}
                    </h3>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Editable Certification Cards */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-purple-400" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-slate-100">
                Certifications (Editable Templates)
              </h3>
            </div>
            <p className="text-xs font-mono text-slate-400">
              Update verified credentials in <code className="text-sky-300">src/data/achievements.js</code>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certificationsData.map((cert) => {
              const hasCredential = isValidConfiguredUrl(cert.credentialUrl);
              return (
                <article
                  key={cert.id}
                  className={`glass-card glass-card-hover rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 ${
                    cert.isPlaceholder
                      ? 'border border-dashed border-slate-700/90'
                      : 'border border-sky-500/30'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-purple-300">{cert.issuer}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                          cert.isPlaceholder
                            ? 'bg-slate-800 text-slate-300 border-slate-700'
                            : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-100">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-slate-400">{cert.date}</p>
                    {cert.note && (
                      <p className="text-sm text-slate-300 pt-1">{cert.note}</p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-800/80">
                    {hasCredential ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-sky-200 transition-colors"
                      >
                        <span>View Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onUnconfiguredLink(
                            'Certification Credential',
                            'Add your verified certificate details and credentialUrl in src/data/achievements.js.'
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-sky-300 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Configure Credential Link</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

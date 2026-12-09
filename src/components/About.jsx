import { Brain, Cloud, Code2, Cpu, Database, MapPin, Server, Terminal } from 'lucide-react';
import { profileData } from '../data';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

const INTEREST_ICONS = {
  'Artificial Intelligence': Brain,
  'Machine Learning': Cpu,
  'Web Development': Code2,
  'Frontend Development': Terminal,
  'Backend Development': Server,
  'Software Engineering': Database,
  'Cloud and AI Technologies': Cloud,
};

export default function About() {
  const { ref, isVisible } = useReveal();
  const { about } = profileData;

  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="About Me"
          title={about.heading}
          subtitle="Focused on practical learning, strong engineering fundamentals, and intelligent software systems."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Portrait + Narrative & Career Goal Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            {/* Framed Portrait */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-start lg:items-center xl:items-start gap-5 pb-5 border-b border-slate-800/80">
              <div className="relative shrink-0 p-[3px] rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-500 shadow-xl shadow-sky-500/15">
                <div className="w-28 h-32 rounded-[13px] overflow-hidden bg-slate-900">
                  <img
                    src={profileData.avatarUrl}
                    alt={`${profileData.fullName} portrait`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="space-y-1.5 text-center sm:text-left lg:text-center xl:text-left">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-sky-500/12 text-sky-300 border border-sky-500/25">
                  Developer Profile
                </span>
                <h3 className="font-display text-xl font-bold text-slate-50">
                  {profileData.fullName}
                </h3>
                <p className="text-xs font-mono text-purple-300">
                  B.E. AIML Student · Diploma in Computer Engg
                </p>
                <p className="text-xs text-slate-400 inline-flex items-center gap-1.5 justify-center sm:justify-start lg:justify-center xl:justify-start">
                  <MapPin className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  <span>{profileData.location}</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-semibold text-slate-100">
                Who I Am
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {about.intro}
              </p>
              {about.resumeSummary && (
                <p className="text-slate-300 leading-relaxed text-sm">
                  {about.resumeSummary}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-800/80 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-purple-300">
                Career Direction
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {about.careerGoal}
              </p>
            </div>
          </div>

          {/* Core Interest Areas Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.interests.map((interest) => {
              const Icon = INTEREST_ICONS[interest.title] || Brain;
              return (
                <div
                  key={interest.title}
                  className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 border border-sky-400/25 flex items-center justify-center shrink-0 text-sky-300">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display font-semibold text-slate-100 text-base">
                      {interest.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

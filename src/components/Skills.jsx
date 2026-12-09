import { useState } from 'react';
import { CheckCircle2, Compass } from 'lucide-react';
import { skillCategories, skillsData } from '../data';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { ref, isVisible } = useReveal();

  const filteredSkills =
    selectedCategory === 'all'
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  const practicalSkills = filteredSkills.filter((skill) => skill.tier === 'practical');
  const learningSkills = filteredSkills.filter((skill) => skill.tier === 'learning');

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Technical Skills"
          title="Practical Stack & Learning Focus"
          subtitle="Clear separation between technologies applied in hands-on development and domains currently being explored — without artificial proficiency percentages."
        />

        {/* Interactive Category Filters */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {skillCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-md shadow-sky-500/20'
                    : 'bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-sky-400/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-10">
          {/* Practical Experience Tier */}
          {practicalSkills.length > 0 && (
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <CheckCircle2 className="w-5 h-5 text-sky-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Practical Experience
                </h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                  {practicalSkills.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {practicalSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-card glass-card-hover rounded-2xl p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-semibold text-lg text-slate-50">
                        {skill.name}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-sky-500/15 text-sky-300 border border-sky-500/30 shrink-0">
                        {skill.statusLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Currently Learning Tier */}
          {learningSkills.length > 0 && (
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Compass className="w-5 h-5 text-purple-400" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-slate-100">
                  Currently Learning &amp; Exploring
                </h3>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  {learningSkills.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {learningSkills.map((skill) => (
                  <div
                    key={skill.name}
                    className="glass-card glass-card-hover rounded-2xl p-5 space-y-2.5 border-purple-500/20"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-semibold text-lg text-slate-50">
                        {skill.name}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-purple-500/15 text-purple-300 border border-purple-500/30 shrink-0">
                        {skill.statusLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

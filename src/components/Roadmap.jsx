import { useState } from 'react';
import { ArrowRight, Milestone } from 'lucide-react';
import { roadmapData, roadmapStatusConfig } from '../data';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Roadmap() {
  const [selectedStep, setSelectedStep] = useState(roadmapData[0]);
  const { ref, isVisible } = useReveal();

  return (
    <section id="roadmap" className="py-20 sm:py-24 relative">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Learning Journey"
          title="From Web Foundations to AI Engineering & Cloud"
          subtitle="A transparent progression roadmap tracked with editable status indicators rather than arbitrary percentage bars."
        />

        {/* Status Legend */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          {Object.entries(roadmapStatusConfig).map(([key, config]) => (
            <span
              key={key}
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border ${config.badgeClass}`}
            >
              <span className={`w-2 h-2 rounded-full ${config.dotClass}`} aria-hidden="true" />
              {config.label}
            </span>
          ))}
        </div>

        {/* Interactive Roadmap Chain */}
        <div className="glass-card rounded-3xl p-5 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
            {roadmapData.map((node, index) => {
              const statusStyle =
                roadmapStatusConfig[node.status] || roadmapStatusConfig.Exploring;
              const isSelected = selectedStep?.step === node.step;

              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => setSelectedStep(node)}
                  className={`group relative text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-sky-500/20 to-purple-500/20 border-sky-400/60 shadow-lg shadow-sky-500/10'
                      : 'bg-slate-900/75 border-slate-800/90 hover:border-sky-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-slate-400">
                      #{String(node.step).padStart(2, '0')}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${statusStyle.badgeClass}`}
                    >
                      {statusStyle.label}
                    </span>
                  </div>

                  <p className="font-display font-semibold text-sm sm:text-base text-slate-100 group-hover:text-white pr-4">
                    {node.title}
                  </p>
                  <p className="text-[11px] font-mono text-slate-400 mt-1">{node.phase}</p>

                  {index < roadmapData.length - 1 && (
                    <ArrowRight
                      className="hidden xl:block w-3.5 h-3.5 text-slate-500 absolute right-3 bottom-3.5 group-hover:text-sky-400 transition-colors"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Step Focus Card */}
          {selectedStep && (
            <div className="rounded-2xl bg-[#040714]/85 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-300 shrink-0">
                  <Milestone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="text-xs font-mono text-sky-300">
                      Step {selectedStep.step} · {selectedStep.phase}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${
                        (roadmapStatusConfig[selectedStep.status] || roadmapStatusConfig.Exploring)
                          .badgeClass
                      }`}
                    >
                      {selectedStep.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-50 mt-0.5">
                    {selectedStep.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">{selectedStep.note}</p>
                </div>
              </div>

              <p className="text-xs font-mono text-slate-400 shrink-0">
                Editable in <code className="text-sky-300">src/data/roadmap.js</code>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

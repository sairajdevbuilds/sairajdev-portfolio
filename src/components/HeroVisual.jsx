import { Cpu, Layers, MapPin, Sparkles } from 'lucide-react';
import { profileData } from '../data';

/**
 * Animated abstract AI neural-core & developer portrait visual for the Hero.
 */
export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg mx-auto lg:mx-0 lg:ml-auto">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 bg-gradient-to-tr from-sky-500/20 via-indigo-500/10 to-purple-500/25 rounded-3xl blur-3xl opacity-80 pointer-events-none"
      />

      <div className="relative glass-card rounded-3xl p-5 sm:p-6 border border-sky-400/20 overflow-hidden">
        {/* Developer Profile Header with Portrait */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-800/80">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0 p-[2px] rounded-2xl bg-gradient-to-br from-sky-400 via-indigo-500 to-purple-500 shadow-lg shadow-sky-500/20">
              <div className="w-14 h-14 rounded-[14px] overflow-hidden bg-slate-900">
                <img
                  src={profileData.avatarUrl}
                  alt={profileData.fullName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#050816]"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-slate-50 text-base truncate">
                {profileData.fullName}
              </p>
              <p className="text-xs font-mono text-sky-300 truncate">
                B.E. AIML · Full Stack Dev
              </p>
              <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-purple-400 shrink-0" aria-hidden="true" />
                <span>{profileData.location}</span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-sky-300 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-full shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            AIML
          </span>
        </div>

        {/* Animated Neural & System Architecture SVG */}
        <div className="relative my-4 rounded-2xl bg-[#040714]/85 border border-slate-800/90 p-3">
          <svg
            viewBox="0 0 420 210"
            className="w-full h-auto"
            role="img"
            aria-label="Abstract AI neural network and full stack architecture illustration"
          >
            <defs>
              <linearGradient id="neuralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
              <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.38" />
                <stop offset="65%" stopColor="#8b5cf6" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#050816" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle grid lines */}
            <g stroke="rgba(148,163,184,0.08)" strokeWidth="1">
              <line x1="0" y1="52" x2="420" y2="52" />
              <line x1="0" y1="105" x2="420" y2="105" />
              <line x1="0" y1="158" x2="420" y2="158" />
              <line x1="105" y1="0" x2="105" y2="210" />
              <line x1="210" y1="0" x2="210" y2="210" />
              <line x1="315" y1="0" x2="315" y2="210" />
            </g>

            {/* Central ambient glow */}
            <circle cx="210" cy="105" r="84" fill="url(#coreGlow)" className="animate-pulse-ring" />

            {/* Animated signal paths */}
            <g fill="none" stroke="url(#neuralGrad)" strokeWidth="1.75" strokeOpacity="0.75">
              <path d="M72 48 L146 76 L210 105" className="animate-dash-flow" />
              <path d="M72 105 L146 134 L210 105" className="animate-dash-flow" />
              <path d="M72 162 L146 134 L210 105" className="animate-dash-flow" />
              <path d="M146 76 L274 68 L348 50" className="animate-dash-flow" />
              <path d="M210 105 L274 68 L348 105" className="animate-dash-flow" />
              <path d="M210 105 L274 144 L348 160" className="animate-dash-flow" />
            </g>

            {/* Outer orbital ring */}
            <circle
              cx="210"
              cy="105"
              r="44"
              fill="none"
              stroke="url(#neuralGrad)"
              strokeWidth="1.25"
              strokeDasharray="4 5"
              opacity="0.65"
            />

            {/* Input nodes */}
            {[
              { cx: 72, cy: 48, label: 'UI' },
              { cx: 72, cy: 105, label: 'API' },
              { cx: 72, cy: 162, label: 'DB' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.cx} cy={node.cy} r="15" fill="#0b132b" stroke="#38bdf8" strokeWidth="1.5" />
                <text
                  x={node.cx}
                  y={node.cy + 3.5}
                  textAnchor="middle"
                  fill="#bae6fd"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* Hidden nodes */}
            <circle cx="146" cy="76" r="7" fill="#38bdf8" />
            <circle cx="146" cy="134" r="7" fill="#818cf8" />
            <circle cx="274" cy="68" r="7" fill="#818cf8" />
            <circle cx="274" cy="144" r="7" fill="#a855f7" />

            {/* Core AI Engine Node */}
            <circle cx="210" cy="105" r="23" fill="#0a1026" stroke="url(#neuralGrad)" strokeWidth="2.5" />
            <text
              x="210"
              y="102"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="10"
              fontWeight="700"
              fontFamily="Space Grotesk, sans-serif"
            >
              AI
            </text>
            <text
              x="210"
              y="114"
              textAnchor="middle"
              fill="#93c5fd"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              CORE
            </text>

            {/* Output nodes */}
            {[
              { cx: 348, cy: 50, label: 'ML' },
              { cx: 348, cy: 105, label: 'WEB' },
              { cx: 348, cy: 160, label: 'AWS' },
            ].map((node) => (
              <g key={node.label}>
                <circle cx={node.cx} cy={node.cy} r="15" fill="#130f2c" stroke="#a855f7" strokeWidth="1.5" />
                <text
                  x={node.cx}
                  y={node.cy + 3.5}
                  textAnchor="middle"
                  fill="#e9d5ff"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Structured engineering snippet */}
        <div className="rounded-2xl bg-[#040714]/90 border border-slate-800/80 p-4 font-mono text-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-sky-300">const developer = &#123;</span>
            <span className="text-[11px] text-purple-300 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AIML Track
            </span>
          </div>
          <p className="pl-3 text-slate-300">
            focus: <span className="text-emerald-300">&quot;AI Engineering &amp; Full Stack&quot;</span>,
          </p>
          <p className="pl-3 text-slate-300">
            stack: <span className="text-sky-300">[&quot;React&quot;, &quot;Node&quot;, &quot;MySQL&quot;, &quot;MongoDB&quot;]</span>,
          </p>
          <p className="pl-3 text-slate-300">
            exploring: <span className="text-purple-300">[&quot;Python&quot;, &quot;ML&quot;, &quot;MLOps&quot;, &quot;Agentic AI&quot;]</span>
          </p>
          <div className="text-sky-300">&#125;;</div>
        </div>

        {/* Compact floating badges */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 px-3 py-2.5 flex items-center gap-2.5">
            <Layers className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[11px] text-slate-400">Web &amp; Cloud</p>
              <p className="text-xs font-semibold text-slate-100">React · Node · AWS</p>
            </div>
          </div>
          <div className="rounded-xl bg-slate-900/70 border border-slate-800 px-3 py-2.5 flex items-center gap-2.5">
            <Cpu className="w-4 h-4 text-purple-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[11px] text-slate-400">Specialization</p>
              <p className="text-xs font-semibold text-slate-100">AIML &amp; Analytics</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

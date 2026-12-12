import React from 'react';
import { Trophy, Award, Building2, CheckCircle2, Cpu } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      className="py-20 bg-[#030712] relative overflow-hidden border-t border-slate-900"
    >
      {/* Background Ambient Glows matching existing portfolio palette */}
      <div className="absolute top-1/4 left-0 w-[480px] h-[480px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[480px] h-[480px] bg-cyan-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 space-y-3">
          <div className="text-xs font-bold text-purple-400 tracking-widest uppercase flex items-center gap-2">
            <span className="w-5 h-[1.5px] bg-purple-500" />
            <span>Achievements</span>
            <span className="w-5 h-[1.5px] bg-purple-500" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight text-balance">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
              Honors{' '}
            </span>
            <span className="text-white">&amp; </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500">
              Recognitions
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Competitive hackathon selection and Agentic AI recognition reflecting collaborative engineering and technical problem-solving.
          </p>
        </div>

        {/* Exactly Two Achievement Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Achievement 1: HackXelerate Hackathon 2026 – Round 2 Qualifier (Prominent Card) */}
          <article className="lg:col-span-7 rounded-2xl bg-[#080d1a]/95 border border-purple-500/30 hover:border-purple-400/50 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1">
            <div>
              {/* Hackathon-Themed Visual Header */}
              <div className="relative h-48 sm:h-52 bg-[#040916] border-b border-slate-800/80 overflow-hidden p-6 flex flex-col justify-between">
                {/* Subtle Hackathon Grid & Bracket SVG Backdrop */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                  viewBox="0 0 640 220"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="hackGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path d="M 32 0 L 0 0 0 32" stroke="#6366f1" strokeWidth="0.6" strokeOpacity="0.35" />
                    </pattern>
                  </defs>
                  <rect width="640" height="220" fill="url(#hackGrid)" />
                  {/* Tournament progression trace */}
                  <path
                    d="M 48 150 H 180 V 110 H 310 M 48 70 H 180 V 110 M 310 110 H 460"
                    stroke="#a855f7"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx="180" cy="110" r="4" fill="#c084fc" />
                  <circle cx="310" cy="110" r="4" fill="#38bdf8" />
                  <circle cx="460" cy="110" r="5" fill="#22d3ee" />
                  <circle cx="460" cy="110" r="14" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.2" />
                </svg>

                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/25 via-transparent to-cyan-900/25 pointer-events-none" />

                {/* Top Visual Row: Unboxed Metadata & Trophy/Award Icon */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold tracking-wide text-purple-300">
                      Hackathon Selection · 2026
                    </div>
                    <div className="text-xs text-slate-400">
                      Round 2 Qualifier
                    </div>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/40 flex items-center justify-center text-amber-400 shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>

                {/* Prominent Statistic Callout: Top 80 out of 800 Teams */}
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4">
                  <div>
                    <div className="text-xs font-medium text-slate-400 mb-1">
                      Team Selection Standing
                    </div>
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-mono tabular-nums">
                        Top 80
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-cyan-300 font-mono tabular-nums">
                        out of 800 Teams
                      </span>
                    </div>
                  </div>

                  {/* Selection Visual Ratio Indicator */}
                  <div className="w-full sm:w-44 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-slate-400">
                      <span>Selected</span>
                      <span className="text-cyan-300 font-semibold">80 / 800</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-800/90 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-400 to-cyan-400"
                        style={{ width: '10%' }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-purple-400 shrink-0" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                    HackXelerate Hackathon 2026 – Round 2 Qualifier
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Qualified for Round 2 of the HackXelerate Hackathon 2026. Our team was selected among the top 80 teams out of 800 participating teams and successfully advanced to the second round.
                </p>
              </div>
            </div>

            {/* Clean Metadata Footer */}
            <div className="px-6 sm:px-8 py-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>Organized by</span>
                </div>
                <div className="text-sm font-semibold text-white">ByteXL</div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Sponsored by</span>
                </div>
                <div className="text-sm font-semibold text-white">Kampus.vc</div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Recognition</span>
                </div>
                <div className="text-sm font-semibold text-slate-200">
                  Advanced to Round 2
                </div>
              </div>
            </div>
          </article>

          {/* Achievement 2: Agentic AI Expo – Consolation Prize */}
          <article className="lg:col-span-5 rounded-2xl bg-[#080d1a]/95 border border-slate-800/90 hover:border-cyan-500/40 shadow-2xl backdrop-blur-md overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1">
            <div>
              {/* AI-Themed Visual Header */}
              <div className="relative h-48 sm:h-52 bg-[#040916] border-b border-slate-800/80 overflow-hidden p-6 flex flex-col justify-between">
                {/* Multi-Agent / Neural Network SVG Backdrop */}
                <svg
                  className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                  viewBox="0 0 460 220"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  {/* Neural Agent Connections */}
                  <path d="M 90 155 L 185 95 L 285 135 L 375 75" stroke="#38bdf8" strokeWidth="1.2" />
                  <path d="M 185 95 L 250 50 L 375 75" stroke="#a855f7" strokeWidth="1.1" strokeDasharray="4 4" />
                  <path d="M 90 155 L 210 175 L 285 135" stroke="#6366f1" strokeWidth="1.1" />
                  {/* Agent Nodes */}
                  <circle cx="90" cy="155" r="5" fill="#6366f1" />
                  <circle cx="185" cy="95" r="6" fill="#38bdf8" />
                  <circle cx="250" cy="50" r="4" fill="#c084fc" />
                  <circle cx="210" cy="175" r="4" fill="#818cf8" />
                  <circle cx="285" cy="135" r="6" fill="#22d3ee" />
                  <circle cx="375" cy="75" r="5" fill="#a855f7" />
                  <circle cx="185" cy="95" r="16" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="1" />
                  <circle cx="285" cy="135" r="16" stroke="#22d3ee" strokeOpacity="0.25" strokeWidth="1" />
                </svg>

                <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-purple-900/20 pointer-events-none" />

                {/* Top Visual Row */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold tracking-wide text-cyan-300">
                      Agentic AI Showcase
                    </div>
                    <div className="text-xs text-slate-400">
                      Prize Recognition
                    </div>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-amber-400 shadow-lg transition-transform duration-300 group-hover:scale-105 shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                </div>

                {/* Bottom Visual Focal Label */}
                <div className="relative z-10 pt-4">
                  <div className="text-xs font-medium text-slate-400 mb-1">
                    Award Distinction
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-purple-300 tracking-tight">
                    Consolation Prize
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-5 h-5 text-cyan-400 shrink-0" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                    Agentic AI Expo – Consolation Prize
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Won a Consolation Prize at the Agentic AI Expo. Our team received consolation prize recognition for our participation and work.
                </p>
              </div>
            </div>

            {/* Clean Metadata Footer */}
            <div className="px-6 sm:px-8 py-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5">
                  <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>Award</span>
                </div>
                <div className="text-sm font-semibold text-white">
                  Consolation Prize
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-slate-500 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Recognition</span>
                </div>
                <div className="text-sm font-semibold text-slate-200">
                  Team Participation &amp; Work
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

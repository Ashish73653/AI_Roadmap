import React, { useState } from 'react';
import {
  Rocket,
  Star,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Circle,
  Layers,
  BarChart3,
  ShieldCheck,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, PRODUCTION_CHECKLIST } from '../data/roadmapData';
import type { ProjectStage, TrackerState } from '../types/tracker';

interface ProjectsViewProps {
  state: TrackerState;
  onSetProjectStage: (projectId: string, stage: ProjectStage) => void;
  onToggleItem: (id: string) => void;
}

const STAGES: ProjectStage[] = ['Not started', 'Planning', 'Building', 'Benchmarking', 'Completed'];

export const ProjectsView: React.FC<ProjectsViewProps> = ({
  state,
  onSetProjectStage,
  onToggleItem,
}) => {
  const [expandedId, setExpandedId] = useState<string>('flagship-1');

  const prodDone = PRODUCTION_CHECKLIST.filter((i) => Boolean(state.completedItems[i.id])).length;

  return (
    <div className="space-y-5">
      <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4">
        <div className="flex items-start gap-3">
          <Rocket className="w-5 h-5 text-[#58a6ff] shrink-0 mt-0.5" />
          <div>
            <h1 className="text-base sm:text-lg font-semibold text-[#e6edf3]">
              Part 14 — Flagship Portfolio Projects
            </h1>
            <p className="text-xs text-[#8b949e] mt-0.5">
              Don&apos;t build all five. Four incomplete projects help less than{' '}
              <strong className="text-[#e6edf3]">2 or 3 production-quality applications</strong> with real benchmarks.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {FLAGSHIP_PROJECTS.map((proj) => {
          const isOpen = expandedId === proj.id;
          const stage = state.projectStages[proj.id] || 'Not started';

          return (
            <div
              key={proj.id}
              className="bg-[#161b22] border border-[#30363d] rounded-md overflow-hidden"
            >
              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  onClick={() => setExpandedId(isOpen ? '' : proj.id)}
                  className="text-left flex-1 min-w-0 space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-[#8b949e]">#{proj.number}</span>
                    <h2 className="text-sm sm:text-base font-semibold text-[#58a6ff]">{proj.name}</h2>
                    {proj.number === 1 && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#d29922]/15 border border-[#d29922]/30 text-[#d29922]">
                        <Star className="w-3 h-3 fill-[#d29922]" />
                        Top Pick
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#8b949e]">{proj.tagline}</p>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={stage}
                    onChange={(e) => onSetProjectStage(proj.id, e.target.value as ProjectStage)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium border focus:outline-none ${
                      stage === 'Completed'
                        ? 'bg-[#238636]/15 border-[#3fb950]/40 text-[#3fb950]'
                        : stage === 'Not started'
                        ? 'bg-[#0d1117] border-[#30363d] text-[#8b949e]'
                        : 'bg-[#1f6feb]/15 border-[#58a6ff]/40 text-[#58a6ff]'
                    }`}
                  >
                    {STAGES.map((s) => (
                      <option key={s} value={s} className="bg-[#0d1117] text-[#e6edf3]">
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => setExpandedId(isOpen ? '' : proj.id)}
                    className="p-1.5 rounded-md bg-[#21262d] border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3]"
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-4 pb-4 pt-3 border-t border-[#30363d] space-y-3.5 bg-[#0d1117]/40">
                  <div className="rounded-md bg-[#0d1117] border border-[#30363d] p-3">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8b949e] mb-1">
                      Problem Statement
                    </div>
                    <p className="text-xs text-[#e6edf3] leading-relaxed">{proj.problem}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {proj.howItWorks.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-xs font-semibold text-[#e6edf3]">How It Works</div>
                        <ol className="space-y-1">
                          {proj.howItWorks.map((step, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-xs text-[#8b949e]">
                              <span className="font-mono text-[#58a6ff] shrink-0">{idx + 1}.</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {proj.features.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="text-xs font-semibold text-[#e6edf3]">Key Features</div>
                        <ul className="space-y-1">
                          {proj.features.map((f, idx) => (
                            <li key={idx} className="text-xs text-[#8b949e] flex items-start gap-2">
                              <span className="text-[#58a6ff]">•</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#e6edf3] mb-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#58a6ff]" />
                          Tech Stack
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {proj.techStack.map((t, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-[#0d1117] border border-[#30363d] text-[11px] font-mono text-[#e6edf3]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {proj.metrics.length > 0 && (
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#e6edf3] mb-1">
                            <BarChart3 className="w-3.5 h-3.5 text-[#3fb950]" />
                            Metrics to Measure
                          </div>
                          <ul className="space-y-1">
                            {proj.metrics.map((m, idx) => (
                              <li key={idx} className="text-xs text-[#8b949e]">
                                • {m}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {proj.whyDifferent && (
                    <div className="text-xs text-[#e6edf3] bg-[#161b22] border border-[#30363d] rounded-md px-3 py-2">
                      <strong className="text-[#58a6ff]">Why it stands out: </strong>
                      {proj.whyDifferent}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Production Checklist */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#3fb950]" />
            <h2 className="text-sm font-semibold text-[#e6edf3]">
              Make Your Projects Look Like Real Products
            </h2>
          </div>
          <span className="text-xs font-mono text-[#3fb950]">
            {prodDone}/{PRODUCTION_CHECKLIST.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {PRODUCTION_CHECKLIST.map((item) => {
            const checked = Boolean(state.completedItems[item.id]);
            return (
              <button
                key={item.id}
                onClick={() => onToggleItem(item.id)}
                className={`flex items-start gap-2 p-2 rounded-md border text-left transition-colors ${
                  checked
                    ? 'bg-[#238636]/10 border-[#3fb950]/25 text-[#8b949e]'
                    : 'bg-[#0d1117] hover:bg-[#1c2128] border-[#30363d] text-[#e6edf3]'
                }`}
              >
                {checked ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3fb950] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-[#484f58] shrink-0 mt-0.5" />
                )}
                <span className={`text-xs ${checked ? 'line-through' : ''}`}>{item.text}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

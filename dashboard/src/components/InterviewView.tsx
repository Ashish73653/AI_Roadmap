import React, { useState } from 'react';
import { GraduationCap, CheckCircle2, Circle, MessageSquare, ListChecks } from 'lucide-react';
import {
  INTERVIEW_AREAS,
  INTERVIEW_PRACTICE_QUESTIONS,
  MASTER_CHECKLIST,
} from '../data/roadmapData';
import type { TrackerState } from '../types/tracker';

interface InterviewViewProps {
  state: TrackerState;
  onToggleItem: (id: string) => void;
}

export const InterviewView: React.FC<InterviewViewProps> = ({ state, onToggleItem }) => {
  const [tab, setTab] = useState<'interview' | 'master'>('interview');

  const intDone = INTERVIEW_AREAS.filter((a) => Boolean(state.completedItems[a.id])).length;
  const qDone = INTERVIEW_PRACTICE_QUESTIONS.filter((q) => Boolean(state.completedItems[q.id])).length;
  const masterTotal = MASTER_CHECKLIST.reduce((acc, s) => acc + s.items.length, 0);
  const masterDone = MASTER_CHECKLIST.reduce(
    (acc, s) => acc + s.items.filter((i) => Boolean(state.completedItems[i.id])).length,
    0
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#e6edf3]">Interview &amp; Master Checklist</h1>
          <p className="text-xs text-[#8b949e]">
            Explain concepts and projects without depending on tutorials
          </p>
        </div>

        <div className="inline-flex p-1 rounded-md bg-[#161b22] border border-[#30363d] self-start">
          <button
            onClick={() => setTab('interview')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors ${
              tab === 'interview' ? 'bg-[#21262d] text-[#e6edf3]' : 'text-[#8b949e] hover:text-[#e6edf3]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            Interview ({intDone}/{INTERVIEW_AREAS.length})
          </button>
          <button
            onClick={() => setTab('master')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-colors ${
              tab === 'master' ? 'bg-[#21262d] text-[#e6edf3]' : 'text-[#8b949e] hover:text-[#e6edf3]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            Master ({masterDone}/{masterTotal})
          </button>
        </div>
      </div>

      {tab === 'interview' ? (
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#e6edf3]">
              Part 15 — Technical Interview Syllabus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {INTERVIEW_AREAS.map((area) => {
                const checked = Boolean(state.completedItems[area.id]);
                return (
                  <button
                    key={area.id}
                    onClick={() => onToggleItem(area.id)}
                    className={`flex items-start gap-2.5 p-3 rounded-md border text-left transition-colors ${
                      checked
                        ? 'bg-[#238636]/10 border-[#3fb950]/30'
                        : 'bg-[#0d1117] hover:bg-[#1c2128] border-[#30363d]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3fb950] shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#484f58] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="text-xs font-semibold text-[#e6edf3]">{area.area}</div>
                      <div className="text-[11px] text-[#8b949e] mt-0.5">{area.topics}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#58a6ff]" />
                <h2 className="text-sm font-semibold text-[#e6edf3]">
                  Practise Explaining Your Own Projects
                </h2>
              </div>
              <span className="text-xs font-mono text-[#58a6ff]">
                {qDone}/{INTERVIEW_PRACTICE_QUESTIONS.length}
              </span>
            </div>
            <div className="space-y-1.5">
              {INTERVIEW_PRACTICE_QUESTIONS.map((q) => {
                const checked = Boolean(state.completedItems[q.id]);
                return (
                  <button
                    key={q.id}
                    onClick={() => onToggleItem(q.id)}
                    className={`w-full flex items-center gap-2.5 p-2.5 rounded-md border text-left transition-colors ${
                      checked
                        ? 'bg-[#238636]/10 border-[#3fb950]/25 text-[#8b949e]'
                        : 'bg-[#0d1117] hover:bg-[#1c2128] border-[#30363d] text-[#e6edf3]'
                    }`}
                  >
                    {checked ? (
                      <CheckCircle2 className="w-4 h-4 text-[#3fb950] shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[#484f58] shrink-0" />
                    )}
                    <span className={`text-xs ${checked ? 'line-through' : ''}`}>{q.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {MASTER_CHECKLIST.map((sec) => {
            const done = sec.items.filter((i) => Boolean(state.completedItems[i.id])).length;
            const pct = Math.round((done / sec.items.length) * 100);
            return (
              <div
                key={sec.id}
                className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-semibold text-[#e6edf3]">{sec.title}</h3>
                  <span className="text-[11px] font-mono text-[#3fb950]">
                    {done}/{sec.items.length} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#21262d] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3fb950] rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="space-y-1 pt-1">
                  {sec.items.map((item) => {
                    const checked = Boolean(state.completedItems[item.id]);
                    return (
                      <button
                        key={item.id}
                        onClick={() => onToggleItem(item.id)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-left transition-colors ${
                          checked
                            ? 'bg-[#238636]/10 text-[#8b949e]'
                            : 'hover:bg-[#21262d] text-[#e6edf3]'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#3fb950] shrink-0" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-[#484f58] shrink-0" />
                        )}
                        <span className={`text-xs ${checked ? 'line-through' : ''}`}>{item.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

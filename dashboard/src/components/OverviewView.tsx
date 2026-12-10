import React, { useState } from 'react';
import {
  Flame,
  CheckCircle2,
  Clock,
  ArrowRight,
  Code2,
  BookOpen,
  Compass,
  Flag,
  ChevronDown,
  ChevronUp,
  GitCommitHorizontal,
} from 'lucide-react';
import {
  PROFILE_META,
  ROADMAP_PARTS,
  LEARNING_ORDER,
  PRIORITY_GUIDE,
} from '../data/roadmapData';
import { ActivityHeatmap } from './ActivityHeatmap';
import type { NavTab, TrackerState } from '../types/tracker';

interface OverviewViewProps {
  state: TrackerState;
  analytics: {
    todayKey: string;
    totalSyllabusItems: number;
    completedSyllabusItems: number;
    overallPct: number;
    partStats: {
      partNumber: number;
      total: number;
      done: number;
      pct: number;
      status: 'Not started' | 'In progress' | 'Completed';
    }[];
    dailyActivity: Record<string, { topics: string[]; minutes: number; logs: { id: string }[] }>;
    todayTopicsCount: number;
    todayMinutes: number;
    todayItemsDetailed: {
      id: string;
      text: string;
      partNumber: number;
      partTitle: string;
      context: string;
      completedAt: string;
    }[];
    todayLogs: { id: string; summary: string; partLabel: string; minutes: number }[];
    streak: number;
    totalMinutesLogged: number;
    activeDaysCount: number;
    masterTotal: number;
    masterDone: number;
  };
  onNavigate: (tab: NavTab) => void;
  onOpenPart: (partNumber: number) => void;
  onToggleDsaToday: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  state,
  analytics,
  onNavigate,
  onOpenPart,
  onToggleDsaToday,
}) => {
  const [showGuide, setShowGuide] = useState<'order' | 'priority' | null>(null);
  const dsaDoneToday = Boolean(state.dsaDays[analytics.todayKey]);
  const goalPct = Math.min(100, Math.round((analytics.todayMinutes / state.dailyGoalMinutes) * 100));

  const todayFormatted = new Date().toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const nextPart =
    ROADMAP_PARTS.find((p) => {
      const st = analytics.partStats.find((s) => s.partNumber === p.number);
      return p.priority === 'High' && st && st.status !== 'Completed';
    }) || ROADMAP_PARTS[0];

  const nextPartStat = analytics.partStats.find((s) => s.partNumber === nextPart.number);

  return (
    <div className="space-y-5">
      {/* Sleek GitHub Header Summary Box */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-[#8b949e]">{todayFormatted}</span>
              <span className="text-[11px] px-2 py-0.5 rounded-full border border-[#30363d] text-[#8b949e]">
                Public Roadmap
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-semibold text-[#e6edf3] tracking-tight">
              AI Engineer — Complete Learning Syllabus
            </h1>
            <p className="text-xs text-[#8b949e] font-mono">{PROFILE_META.careerCombo}</p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                onClick={() => onNavigate('today')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium transition-colors"
              >
                <GitCommitHorizontal className="w-3.5 h-3.5" />
                Log Today
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={onToggleDsaToday}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                  dsaDoneToday
                    ? 'bg-[#238636]/15 border-[#3fb950]/40 text-[#3fb950]'
                    : 'bg-[#21262d] hover:bg-[#30363d] border-[#30363d] text-[#e6edf3]'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                {dsaDoneToday ? 'Java DSA Done ✓' : 'Mark Java DSA'}
              </button>
            </div>
          </div>

          {/* Compact Mastery Summary */}
          <div className="flex items-center gap-4 bg-[#0d1117] border border-[#30363d] rounded-md p-3.5 self-start lg:self-auto">
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#21262d"
                  strokeWidth="3"
                />
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#3fb950"
                  strokeWidth="3"
                  strokeDasharray={`${analytics.overallPct}, 100`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-xs font-bold font-mono text-[#e6edf3]">
                {analytics.overallPct}%
              </span>
            </div>
            <div>
              <div className="text-[11px] text-[#8b949e]">Overall Progress</div>
              <div className="text-base font-semibold text-[#e6edf3] font-mono">
                {analytics.completedSyllabusItems}
                <span className="text-xs text-[#8b949e] font-normal">/{analytics.totalSyllabusItems}</span>
              </div>
              <div className="text-[11px] text-[#8b949e]">
                Master: {analytics.masterDone}/{analytics.masterTotal}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Compact Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-[#161b22] border border-[#30363d] rounded-md p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] mb-1.5">
            <span className="text-xs">Done Today</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-[#3fb950]" />
          </div>
          <div className="text-xl font-semibold text-[#e6edf3] font-mono">{analytics.todayTopicsCount}</div>
          <p className="text-[11px] text-[#8b949e] mt-0.5">
            {analytics.todayLogs.length} session{analytics.todayLogs.length === 1 ? '' : 's'} logged
          </p>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-md p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] mb-1.5">
            <span className="text-xs">Study Time Today</span>
            <Clock className="w-3.5 h-3.5 text-[#58a6ff]" />
          </div>
          <div className="text-xl font-semibold text-[#e6edf3] font-mono">
            {analytics.todayMinutes}m
            <span className="text-xs text-[#8b949e] font-normal"> / {state.dailyGoalMinutes}m</span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-[#21262d] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3fb950] rounded-full transition-all"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-md p-3.5">
          <div className="flex items-center justify-between text-[#8b949e] mb-1.5">
            <span className="text-xs">Streak</span>
            <Flame className="w-3.5 h-3.5 text-[#d29922]" />
          </div>
          <div className="text-xl font-semibold text-[#e6edf3] font-mono">
            {analytics.streak} <span className="text-xs text-[#8b949e] font-normal">days</span>
          </div>
          <p className="text-[11px] text-[#8b949e] mt-0.5">{analytics.activeDaysCount} active days</p>
        </div>

        <button
          onClick={() => onOpenPart(nextPart.number)}
          className="text-left bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] hover:border-[#58a6ff]/60 rounded-md p-3.5 transition-colors"
        >
          <div className="flex items-center justify-between text-[#8b949e] mb-1.5">
            <span className="text-xs">Next Up</span>
            <BookOpen className="w-3.5 h-3.5 text-[#58a6ff]" />
          </div>
          <div className="text-xs font-semibold text-[#e6edf3] line-clamp-1">
            Part {nextPart.number}: {nextPart.title}
          </div>
          <p className="text-[11px] text-[#58a6ff] mt-1 font-mono">
            {nextPartStat?.done || 0}/{nextPartStat?.total || 0} completed →
          </p>
        </button>
      </div>

      {/* What I Did Today */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-semibold text-[#e6edf3] uppercase tracking-wider">
            Today&apos;s Activity
          </h2>
          <button
            onClick={() => onNavigate('today')}
            className="text-xs text-[#58a6ff] hover:underline"
          >
            Open log →
          </button>
        </div>

        {analytics.todayItemsDetailed.length === 0 && analytics.todayLogs.length === 0 && !dsaDoneToday ? (
          <div className="rounded-md border border-dashed border-[#30363d] bg-[#0d1117] p-4 text-center">
            <p className="text-xs text-[#8b949e]">
              No activity recorded yet today. Tick any topic in Syllabus or log a study session.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {dsaDoneToday && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#238636]/10 border border-[#3fb950]/30 text-xs text-[#3fb950]">
                <Code2 className="w-3.5 h-3.5 shrink-0" />
                <span>Practised independent Java DSA today</span>
              </div>
            )}
            {analytics.todayLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between gap-3 px-3 py-2 rounded-md bg-[#0d1117] border border-[#30363d]"
              >
                <div className="min-w-0">
                  <span className="text-[11px] font-mono text-[#58a6ff]">{log.partLabel}</span>
                  <p className="text-xs text-[#e6edf3] mt-0.5">{log.summary}</p>
                </div>
                <span className="text-[11px] font-mono text-[#8b949e] shrink-0">{log.minutes}m</span>
              </div>
            ))}
            {analytics.todayItemsDetailed.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {analytics.todayItemsDetailed.slice(0, 12).map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#0d1117] border border-[#30363d] text-[11px] text-[#e6edf3]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#3fb950] shrink-0" />
                    <span className="truncate max-w-[200px]">{item.text}</span>
                    {item.partNumber > 0 && (
                      <span className="text-[10px] font-mono text-[#8b949e]">P{item.partNumber}</span>
                    )}
                  </span>
                ))}
                {analytics.todayItemsDetailed.length > 12 && (
                  <span className="text-[11px] text-[#8b949e] self-center">
                    +{analytics.todayItemsDetailed.length - 12} more
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Contribution Graph */}
      <ActivityHeatmap dailyActivity={analytics.dailyActivity} dsaDays={state.dsaDays} />

      {/* 16-Part Syllabus Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#e6edf3]">16-Part Roadmap</h2>
          <span className="text-xs text-[#8b949e]">Select a part to track topics</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {ROADMAP_PARTS.map((part) => {
            const st = analytics.partStats.find((s) => s.partNumber === part.number) || {
              done: 0,
              total: 0,
              pct: 0,
              status: 'Not started',
            };
            const priorityClass =
              part.priority === 'High'
                ? 'text-[#f85149] border-[#f85149]/30 bg-[#f85149]/10'
                : part.priority === 'Medium'
                ? 'text-[#d29922] border-[#d29922]/30 bg-[#d29922]/10'
                : 'text-[#3fb950] border-[#3fb950]/30 bg-[#3fb950]/10';

            return (
              <button
                key={part.id}
                onClick={() => onOpenPart(part.number)}
                className="text-left bg-[#161b22] hover:bg-[#1c2128] border border-[#30363d] hover:border-[#58a6ff]/60 rounded-md p-3.5 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#8b949e]">PART {part.number}</span>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${priorityClass}`}>
                      {part.priority}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold text-[#58a6ff] leading-snug line-clamp-2">
                    {part.title}
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={
                        st.status === 'Completed'
                          ? 'text-[#3fb950]'
                          : st.status === 'In progress'
                          ? 'text-[#d29922]'
                          : 'text-[#8b949e]'
                      }
                    >
                      {st.status}
                    </span>
                    <span className="font-mono text-[#8b949e]">
                      {st.done}/{st.total} ({st.pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#21262d] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#3fb950] rounded-full transition-all duration-300"
                      style={{ width: `${st.pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Reference: Learning Order & Priority Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-[#161b22] border border-[#30363d] rounded-md overflow-hidden">
          <button
            onClick={() => setShowGuide(showGuide === 'order' ? null : 'order')}
            className="w-full flex items-center justify-between p-3.5 text-left hover:bg-[#1c2128]"
          >
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#58a6ff]" />
              <span className="text-xs font-semibold text-[#e6edf3]">Recommended Learning Order (10 stages)</span>
            </div>
            {showGuide === 'order' ? (
              <ChevronUp className="w-4 h-4 text-[#8b949e]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#8b949e]" />
            )}
          </button>
          {showGuide === 'order' && (
            <div className="px-3.5 pb-3.5 space-y-2 border-t border-[#30363d] pt-3">
              {LEARNING_ORDER.map((step) => (
                <div key={step.step} className="flex items-start gap-2 text-xs">
                  <span className="font-mono text-[#58a6ff] shrink-0">{step.step}.</span>
                  <div>
                    <span className="font-semibold text-[#e6edf3]">{step.title}: </span>
                    <span className="text-[#8b949e]">{step.chain}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-[#161b22] border border-[#30363d] rounded-md overflow-hidden">
          <button
            onClick={() => setShowGuide(showGuide === 'priority' ? null : 'priority')}
            className="w-full flex items-center justify-between p-3.5 text-left hover:bg-[#1c2128]"
          >
            <div className="flex items-center gap-2">
              <Flag className="w-4 h-4 text-[#f78166]" />
              <span className="text-xs font-semibold text-[#e6edf3]">Priority Guide</span>
            </div>
            {showGuide === 'priority' ? (
              <ChevronUp className="w-4 h-4 text-[#8b949e]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#8b949e]" />
            )}
          </button>
          {showGuide === 'priority' && (
            <div className="px-3.5 pb-3.5 space-y-1.5 border-t border-[#30363d] pt-3">
              {PRIORITY_GUIDE.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[#21262d] last:border-0">
                  <div>
                    <span className="font-medium text-[#e6edf3]">{item.subject}</span>
                    <span className="text-[#8b949e]"> — {item.why}</span>
                  </div>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                      item.level === 'High'
                        ? 'bg-[#f85149]/10 text-[#f85149]'
                        : item.level === 'Medium'
                        ? 'bg-[#d29922]/10 text-[#d29922]'
                        : 'bg-[#3fb950]/10 text-[#3fb950]'
                    }`}
                  >
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

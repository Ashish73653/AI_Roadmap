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
  Trophy,
  Zap,
  CalendarDays,
  Circle,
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
    totalXp: number;
    level: number;
    xpInLevel: number;
    xpPct: number;
    rankTitle: string;
    quests: { id: string; label: string; done: boolean; progress: string }[];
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

  const todayDayName = new Date().toLocaleDateString('en-US', { weekday: 'short' });
  const todayPlan = state.weeklyPlan[todayDayName];
  const plannedPart = ROADMAP_PARTS.find((p) => p.number === (todayPlan?.partNumber || 1));

  const nextPart =
    ROADMAP_PARTS.find((p) => {
      const st = analytics.partStats.find((s) => s.partNumber === p.number);
      return p.priority === 'High' && st && st.status !== 'Completed';
    }) || ROADMAP_PARTS[0];

  const nextPartStat = analytics.partStats.find((s) => s.partNumber === nextPart.number);
  const questsDoneCount = analytics.quests.filter((q) => q.done).length;

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Sleek Command Header */}
      <div className="relative overflow-hidden bg-[#11151e] border border-white/[0.08] rounded-xl p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400">{todayFormatted}</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
                <Trophy className="w-3 h-3" />
                Lvl {analytics.level} · {analytics.rankTitle}
              </span>
              <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                {analytics.totalXp} XP
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              AI Engineer Command Center
            </h1>
            <p className="text-xs text-slate-400 font-mono">{PROFILE_META.careerCombo}</p>

            {/* XP Progress Bar */}
            <div className="max-w-md pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                <span>Level {analytics.level} progress</span>
                <span>{analytics.xpInLevel}/200 XP</span>
              </div>
              <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full transition-all duration-500"
                  style={{ width: `${analytics.xpPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                onClick={() => onNavigate('today')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all shadow-lg shadow-indigo-500/20"
              >
                <Zap className="w-3.5 h-3.5" />
                Log Today
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                onClick={() => onNavigate('planner')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-200 text-xs font-medium transition-all"
              >
                <CalendarDays className="w-3.5 h-3.5 text-cyan-400" />
                Planner &amp; Timer
              </button>
              <button
                onClick={onToggleDsaToday}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all ${
                  dsaDoneToday
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-300'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                {dsaDoneToday ? 'Java DSA Done ✓' : 'Java DSA Today'}
              </button>
            </div>
          </div>

          {/* Overall Progress Ring */}
          <div className="flex items-center gap-4 bg-[#090b10] border border-white/[0.08] rounded-xl p-4 self-start lg:self-auto">
            <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="rgba(255,255,255,0.07)"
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
              <span className="absolute text-xs font-bold font-mono text-white">
                {analytics.overallPct}%
              </span>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Syllabus Mastery</div>
              <div className="text-lg font-bold text-white font-mono">
                {analytics.completedSyllabusItems}
                <span className="text-xs text-slate-500 font-normal">/{analytics.totalSyllabusItems}</span>
              </div>
              <div className="text-[11px] text-slate-400">
                Master: {analytics.masterDone}/{analytics.masterTotal}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-[#11151e] border border-white/[0.08] rounded-xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs">Done Today</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">{analytics.todayTopicsCount}</div>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {analytics.todayLogs.length} session{analytics.todayLogs.length === 1 ? '' : 's'} logged
          </p>
        </div>

        <div className="bg-[#11151e] border border-white/[0.08] rounded-xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs">Study Time Today</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {analytics.todayMinutes}m
            <span className="text-xs text-slate-500 font-normal"> / {state.dailyGoalMinutes}m</span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>

        <div className="bg-[#11151e] border border-white/[0.08] rounded-xl p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs">Current Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {analytics.streak} <span className="text-xs text-slate-400 font-normal">days</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-0.5">{analytics.activeDaysCount} total active days</p>
        </div>

        <button
          onClick={() => onOpenPart(nextPart.number)}
          className="text-left bg-[#11151e] hover:bg-[#161b26] border border-white/[0.08] hover:border-indigo-500/40 rounded-xl p-4 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
        >
          <div className="flex items-center justify-between text-slate-400 mb-1.5">
            <span className="text-xs">Next Up</span>
            <BookOpen className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-xs font-semibold text-white line-clamp-1">
            Part {nextPart.number}: {nextPart.title}
          </div>
          <p className="text-[11px] text-indigo-300 mt-1 font-mono">
            {nextPartStat?.done || 0}/{nextPartStat?.total || 0} completed →
          </p>
        </button>
      </div>

      {/* Daily Quests & Today's Plan Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#11151e] border border-white/[0.08] rounded-xl p-4 space-y-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold text-white uppercase tracking-wider">
              Daily Quests ({questsDoneCount}/{analytics.quests.length})
            </h2>
            {questsDoneCount === analytics.quests.length && (
              <span className="text-[10px] font-mono text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                All Complete!
              </span>
            )}
          </div>
          <div className="space-y-2">
            {analytics.quests.map((q) => (
              <div
                key={q.id}
                className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs ${
                  q.done
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                    : 'bg-[#090b10] border-white/[0.06] text-slate-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {q.done ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  )}
                  <span>{q.label}</span>
                </div>
                <span className="font-mono text-[11px] text-slate-400">{q.progress}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Activity & Scheduled Focus */}
        <div className="lg:col-span-7 bg-[#11151e] border border-white/[0.08] rounded-xl p-4 space-y-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-semibold text-white uppercase tracking-wider">
                Today&apos;s Activity
              </h2>
              {plannedPart && (
                <span className="text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                  {todayDayName} Plan: P{plannedPart.number}
                </span>
              )}
            </div>
            <button
              onClick={() => onNavigate('today')}
              className="text-xs text-indigo-400 hover:underline"
            >
              Open log →
            </button>
          </div>

          {analytics.todayItemsDetailed.length === 0 && analytics.todayLogs.length === 0 && !dsaDoneToday ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-[#090b10] p-4 text-center">
              <p className="text-xs text-slate-400">
                No activity recorded yet today. Tick any topic in Syllabus, run a Focus Timer, or log a session.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {analytics.todayLogs.slice(0, 3).map((log) => (
                <div
                  key={log.id}
                  className="flex items-start justify-between gap-3 px-3 py-2 rounded-lg bg-[#090b10] border border-white/[0.06]"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-indigo-300">{log.partLabel}</span>
                    <p className="text-xs text-slate-200 mt-0.5 truncate">{log.summary}</p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 shrink-0">{log.minutes}m</span>
                </div>
              ))}
              {analytics.todayItemsDetailed.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {analytics.todayItemsDetailed.slice(0, 8).map((item) => (
                    <span
                      key={item.id}
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#090b10] border border-white/[0.07] text-[11px] text-slate-200"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate max-w-[180px]">{item.text}</span>
                    </span>
                  ))}
                  {analytics.todayItemsDetailed.length > 8 && (
                    <span className="text-[11px] text-slate-400 self-center">
                      +{analytics.todayItemsDetailed.length - 8} more
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Contribution Graph */}
      <ActivityHeatmap dailyActivity={analytics.dailyActivity} dsaDays={state.dsaDays} />

      {/* 16-Part Syllabus Grid */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">16-Part Roadmap</h2>
          <span className="text-xs text-slate-400">Tap any part to open topics</span>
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
                ? 'text-rose-300 border-rose-500/30 bg-rose-500/10'
                : part.priority === 'Medium'
                ? 'text-amber-300 border-amber-500/30 bg-amber-500/10'
                : 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10';

            return (
              <button
                key={part.id}
                onClick={() => onOpenPart(part.number)}
                className="text-left bg-[#11151e] hover:bg-[#161b26] border border-white/[0.08] hover:border-indigo-500/40 rounded-xl p-3.5 transition-all flex flex-col justify-between gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-slate-400">PART {part.number}</span>
                    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full border ${priorityClass}`}>
                      {part.priority}
                    </span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug line-clamp-2">
                    {part.title}
                  </h3>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span
                      className={
                        st.status === 'Completed'
                          ? 'text-emerald-400'
                          : st.status === 'In progress'
                          ? 'text-amber-300'
                          : 'text-slate-500'
                      }
                    >
                      {st.status}
                    </span>
                    <span className="font-mono text-slate-300">
                      {st.done}/{st.total} ({st.pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full transition-all duration-300"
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
        <div className="bg-[#11151e] border border-white/[0.08] rounded-xl overflow-hidden">
          <button
            onClick={() => setShowGuide(showGuide === 'order' ? null : 'order')}
            className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.03]"
          >
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-white">Recommended Learning Order (10 stages)</span>
            </div>
            {showGuide === 'order' ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>
          {showGuide === 'order' && (
            <div className="px-3.5 pb-3.5 space-y-2 border-t border-white/[0.06] pt-3">
              {LEARNING_ORDER.map((step) => (
                <div key={step.step} className="flex items-start gap-2 text-xs">
                  <span className="font-mono text-indigo-400 shrink-0">{step.step}.</span>
                  <div>
                    <span className="font-semibold text-slate-200">{step.title}: </span>
                    <span className="text-slate-400">{step.chain}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-[#11151e] border border-white/[0.08] rounded-xl overflow-hidden">
          <button
            onClick={() => setShowGuide(showGuide === 'priority' ? null : 'priority')}
            className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.03]"
          >
            <div className="flex items-center gap-2">
              <Flag className="w-4 h-4 text-rose-400" />
              <span className="text-xs font-semibold text-white">Priority Guide</span>
            </div>
            {showGuide === 'priority' ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>
          {showGuide === 'priority' && (
            <div className="px-3.5 pb-3.5 space-y-1.5 border-t border-white/[0.06] pt-3">
              {PRIORITY_GUIDE.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2 text-xs py-1 border-b border-white/[0.04] last:border-0">
                  <div>
                    <span className="font-medium text-slate-200">{item.subject}</span>
                    <span className="text-slate-400"> — {item.why}</span>
                  </div>
                  <span
                    className={`shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                      item.level === 'High'
                        ? 'bg-rose-500/15 text-rose-300'
                        : item.level === 'Medium'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-emerald-500/15 text-emerald-300'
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

import React from 'react';
import {
  Wand2,
  CheckCircle2,
  Circle,
  Trash2,
  CalendarDays,
  Bell,
  BellRing,
  Sparkles,
} from 'lucide-react';
import { ROADMAP_PARTS } from '../data/roadmapData';
import { FocusTimerCard } from './FocusTimerCard';
import { playAlarmChime, triggerHaptic } from '../utils/feedback';
import type { AlarmConfig, DayPlan, LearningLogEntry, TrackerState } from '../types/tracker';

interface PlannerViewProps {
  state: TrackerState;
  todayKey: string;
  itemLookup: Record<string, { text: string; partNumber: number; partTitle: string; context: string }>;
  onToggleItem: (id: string) => void;
  onToggleQueueItem: (id: string) => void;
  onSetTodayQueue: (ids: string[]) => void;
  onUpdateDayPlan: (day: string, plan: DayPlan) => void;
  onSetAlarm: (alarm: AlarmConfig) => void;
  onAutoLog: (entry: Omit<LearningLogEntry, 'id' | 'createdAt'>) => void;
}

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const PlannerView: React.FC<PlannerViewProps> = ({
  state,
  todayKey,
  itemLookup,
  onToggleItem,
  onToggleQueueItem,
  onSetTodayQueue,
  onUpdateDayPlan,
  onSetAlarm,
  onAutoLog,
}) => {
  const todayDayName = new Date().toLocaleDateString('en-US', { weekday: 'short' });

  const handleAutoPlanToday = () => {
    const picked: string[] = [];
    // Pick up to 5 uncompleted topics from High-priority parts first
    const orderedParts = [
      ...ROADMAP_PARTS.filter((p) => p.priority === 'High'),
      ...ROADMAP_PARTS.filter((p) => p.priority !== 'High'),
    ];
    for (const part of orderedParts) {
      for (const sec of part.sections) {
        for (const item of sec.items) {
          if (!state.completedItems[item.id]) {
            picked.push(item.id);
            if (picked.length >= 5) break;
          }
        }
        if (picked.length >= 5) break;
      }
      if (picked.length >= 5) break;
    }
    onSetTodayQueue(picked);
  };

  const queueDone = state.todayQueue.filter((id) => Boolean(state.completedItems[id])).length;

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Study Planner &amp; Focus</h1>
          <p className="text-xs text-slate-400">
            Plan today&apos;s topics, map your weekly sprint, and run focus sessions
          </p>
        </div>
        <button
          onClick={() => {
            triggerHaptic([100, 50, 100]);
            playAlarmChime(true);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-slate-200 self-start sm:self-auto"
        >
          <BellRing className="w-3.5 h-3.5 text-amber-400" />
          Test Alarm &amp; Haptic
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Today's Study Queue */}
        <div className="lg:col-span-7 bg-[#11151e] border border-white/[0.08] rounded-xl p-4 sm:p-5 space-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-white">
                Today&apos;s Study Queue ({queueDone}/{state.todayQueue.length})
              </h2>
              <p className="text-[11px] text-slate-400">Your focused checklist for today</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleAutoPlanToday}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-lg shadow-indigo-500/20"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Auto-Plan 5 Topics
              </button>
              {state.todayQueue.length > 0 && (
                <button
                  onClick={() => onSetTodayQueue([])}
                  className="p-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-400 hover:text-rose-400"
                  title="Clear queue"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {state.todayQueue.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/10 bg-[#090b10] p-6 text-center space-y-2">
              <Sparkles className="w-5 h-5 text-indigo-400 mx-auto" />
              <p className="text-xs text-slate-300">Your queue for today is empty.</p>
              <p className="text-[11px] text-slate-500">
                Click &ldquo;Auto-Plan 5 Topics&rdquo; above or pin any topic from the Syllabus.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {state.todayQueue.map((id) => {
                const info = itemLookup[id];
                const checked = Boolean(state.completedItems[id]);
                return (
                  <div
                    key={id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all ${
                      checked
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-[#090b10] border-white/[0.07] hover:border-indigo-500/40'
                    }`}
                  >
                    <button
                      onClick={() => onToggleItem(id)}
                      className="flex items-center gap-2.5 flex-1 min-w-0 text-left"
                    >
                      {checked ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className={`text-xs font-medium truncate ${checked ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                          {info?.text || id}
                        </div>
                        {info && (
                          <div className="text-[10px] text-slate-500 truncate">
                            Part {info.partNumber} · {info.context}
                          </div>
                        )}
                      </div>
                    </button>
                    <button
                      onClick={() => onToggleQueueItem(id)}
                      className="text-slate-500 hover:text-rose-400 p-1 shrink-0"
                      title="Remove from queue"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Focus Timer & Alarm */}
        <div className="lg:col-span-5">
          <FocusTimerCard
            todayKey={todayKey}
            soundEnabled={state.soundEnabled}
            alarm={state.alarm}
            onSetAlarm={onSetAlarm}
            onAutoLog={onAutoLog}
          />
        </div>
      </div>

      {/* Weekly Sprint Schedule (Mon - Sun) */}
      <div className="bg-[#11151e] border border-white/[0.08] rounded-xl p-4 sm:p-5 space-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-cyan-400" />
            <div>
              <h2 className="text-sm font-semibold text-white">Weekly Study Blueprint</h2>
              <p className="text-[11px] text-slate-400">Assign your primary focus for each day of the week</p>
            </div>
          </div>
          {state.alarm.enabled && (
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              <Bell className="w-3 h-3" />
              {state.alarm.time}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
          {WEEK_DAYS.map((day) => {
            const plan = state.weeklyPlan[day] || { partNumber: 1, note: '' };
            const isToday = day === todayDayName;
            return (
              <div
                key={day}
                className={`rounded-xl p-3 border space-y-2 transition-all ${
                  isToday
                    ? 'bg-indigo-500/10 border-indigo-500/50 shadow-lg shadow-indigo-500/10'
                    : 'bg-[#090b10] border-white/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold ${isToday ? 'text-indigo-300' : 'text-slate-200'}`}>
                    {day}
                  </span>
                  {isToday && (
                    <span className="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                      Today
                    </span>
                  )}
                </div>

                <select
                  value={plan.partNumber}
                  onChange={(e) =>
                    onUpdateDayPlan(day, { ...plan, partNumber: Number(e.target.value) })
                  }
                  className="w-full rounded-lg bg-[#11151e] border border-white/10 px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  {ROADMAP_PARTS.map((p) => (
                    <option key={p.id} value={p.number}>
                      P{p.number}: {p.title.slice(0, 18)}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={plan.note}
                  onChange={(e) => onUpdateDayPlan(day, { ...plan, note: e.target.value })}
                  placeholder="Focus note..."
                  className="w-full rounded-lg bg-[#11151e] border border-white/10 px-2 py-1 text-[11px] text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

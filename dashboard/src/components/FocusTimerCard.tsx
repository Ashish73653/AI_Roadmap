import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Bell, BellOff, Sparkles, Check } from 'lucide-react';
import { ROADMAP_PARTS } from '../data/roadmapData';
import {
  triggerHaptic,
  playAlarmChime,
  sendBrowserNotification,
} from '../utils/feedback';
import type { AlarmConfig, LearningLogEntry } from '../types/tracker';

interface FocusTimerCardProps {
  todayKey: string;
  soundEnabled: boolean;
  alarm: AlarmConfig;
  onSetAlarm: (alarm: AlarmConfig) => void;
  onAutoLog: (entry: Omit<LearningLogEntry, 'id' | 'createdAt'>) => void;
}

const PRESETS = [25, 45, 60];

export const FocusTimerCard: React.FC<FocusTimerCardProps> = ({
  todayKey,
  soundEnabled,
  alarm,
  onSetAlarm,
  onAutoLog,
}) => {
  const [durationMin, setDurationMin] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [partNumber, setPartNumber] = useState(1);
  const [loggedDone, setLoggedDone] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          triggerHaptic([200, 100, 200, 100, 300]);
          playAlarmChime(soundEnabled);
          sendBrowserNotification(
            'Focus Session Complete!',
            `You finished ${durationMin}m of AI Engineering study.`
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, durationMin, soundEnabled]);

  const selectPreset = (mins: number) => {
    setRunning(false);
    setFinished(false);
    setLoggedDone(false);
    setDurationMin(mins);
    setSecondsLeft(mins * 60);
    triggerHaptic(8);
  };

  const resetTimer = () => {
    setRunning(false);
    setFinished(false);
    setLoggedDone(false);
    setSecondsLeft(durationMin * 60);
    triggerHaptic(8);
  };

  const handleLogSession = () => {
    const part = ROADMAP_PARTS.find((p) => p.number === partNumber);
    onAutoLog({
      date: todayKey,
      partNumber,
      partLabel: `Part ${partNumber} — ${part?.title || ''}`,
      summary: `Completed ${durationMin}m deep focus session`,
      minutes: durationMin,
      commitMsg: `learn(part-${partNumber}): ${durationMin}m focus session`,
    });
    setLoggedDone(true);
    setFinished(false);
  };

  const toggleAlarm = async () => {
    if (!alarm.enabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      await Notification.requestPermission().catch(() => {});
    }
    onSetAlarm({ ...alarm, enabled: !alarm.enabled });
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const totalSec = durationMin * 60;
  const pct = totalSec > 0 ? Math.round(((totalSec - secondsLeft) / totalSec) * 100) : 0;

  return (
    <div className="bg-[#11151e] border border-white/[0.08] rounded-xl p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] flex flex-col justify-between gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white">Focus Timer &amp; Alarm</h3>
          <p className="text-[11px] text-slate-400">Pomodoro sprint with auto-log &amp; chime</p>
        </div>
        <div className="flex items-center gap-1">
          {PRESETS.map((m) => (
            <button
              key={m}
              onClick={() => selectPreset(m)}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono transition-colors ${
                durationMin === m
                  ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              {m}m
            </button>
          ))}
        </div>
      </div>

      {/* Countdown Display */}
      <div className="flex items-center justify-between gap-4 bg-[#090b10] border border-white/[0.06] rounded-xl p-3.5">
        <div className="flex items-center gap-3.5">
          <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke={finished ? '#3fb950' : '#6366f1'}
                strokeWidth="3"
                strokeDasharray={`${pct}, 100`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-[11px] font-mono text-slate-300">{pct}%</span>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-white">
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
            <div className="text-[11px] text-slate-400">
              {finished ? 'Session complete!' : running ? 'Deep focus active...' : 'Ready to start'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              triggerHaptic(12);
              setRunning((r) => !r);
            }}
            className={`p-2.5 rounded-xl font-medium transition-all ${
              running
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
            }`}
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={resetTimer}
            className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {finished && !loggedDone && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-2.5">
          <select
            value={partNumber}
            onChange={(e) => setPartNumber(Number(e.target.value))}
            className="flex-1 rounded-lg bg-[#090b10] border border-white/10 px-2.5 py-1.5 text-xs text-white"
          >
            {ROADMAP_PARTS.map((p) => (
              <option key={p.id} value={p.number}>
                Part {p.number}: {p.title}
              </option>
            ))}
          </select>
          <button
            onClick={handleLogSession}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Auto-Log {durationMin}m
          </button>
        </div>
      )}

      {loggedDone && (
        <div className="flex items-center gap-1.5 text-xs text-emerald-400">
          <Check className="w-4 h-4" />
          <span>Logged {durationMin}m to Today&apos;s Activity!</span>
        </div>
      )}

      {/* Daily Study Reminder Alarm */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleAlarm}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors ${
              alarm.enabled
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:text-white'
            }`}
          >
            {alarm.enabled ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
            <span>Daily Alarm</span>
          </button>
        </div>
        <input
          type="time"
          value={alarm.time}
          onChange={(e) => onSetAlarm({ ...alarm, time: e.target.value })}
          className="rounded-lg bg-[#090b10] border border-white/[0.08] px-2.5 py-1 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500"
        />
      </div>
    </div>
  );
};

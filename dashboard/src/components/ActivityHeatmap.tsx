import React, { useMemo } from 'react';
import { getLocalDateKey } from '../hooks/useTrackerState';

interface DailySummary {
  topics: string[];
  minutes: number;
  logs: { id: string }[];
}

interface ActivityHeatmapProps {
  dailyActivity: Record<string, DailySummary>;
  dsaDays: Record<string, boolean>;
}

export const ActivityHeatmap: React.FC<ActivityHeatmapProps> = ({ dailyActivity, dsaDays }) => {
  const { weeks, last7Days, maxBarScore } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dayOfWeek = today.getDay();
    const totalDays = 77 + dayOfWeek + 1;
    const start = new Date(today);
    start.setDate(today.getDate() - (totalDays - 1));

    const cells: {
      key: string;
      label: string;
      score: number;
      topics: number;
      minutes: number;
      hasDsa: boolean;
      isToday: boolean;
    }[] = [];

    const todayKey = getLocalDateKey(today);

    for (let i = 0; i < totalDays; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = getLocalDateKey(d);
      const act = dailyActivity[key];
      const topics = act ? act.topics.length : 0;
      const logsCount = act ? act.logs.length : 0;
      const minutes = act ? act.minutes : 0;
      const hasDsa = Boolean(dsaDays[key]);
      const score = topics + logsCount * 2 + (hasDsa ? 1 : 0);

      cells.push({
        key,
        label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        score,
        topics,
        minutes,
        hasDsa,
        isToday: key === todayKey,
      });
    }

    const weekCols: typeof cells[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      weekCols.push(cells.slice(i, i + 7));
    }

    const last7 = cells.slice(-7);
    const maxScore = Math.max(4, ...last7.map((c) => c.score));

    return { weeks: weekCols, last7Days: last7, maxBarScore: maxScore };
  }, [dailyActivity, dsaDays]);

  const getCellClass = (score: number, isToday: boolean) => {
    const ring = isToday ? 'ring-1 ring-[#58a6ff]' : '';
    if (score === 0) return `bg-[#161b22] border border-[#21262d] ${ring}`;
    if (score <= 2) return `bg-[#0e4429] ${ring}`;
    if (score <= 5) return `bg-[#006d32] ${ring}`;
    if (score <= 9) return `bg-[#26a641] ${ring}`;
    return `bg-[#39d353] ${ring}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* 7-Day Pulse */}
      <div className="lg:col-span-5 bg-[#161b22] border border-[#30363d] rounded-md p-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-xs font-semibold text-[#e6edf3]">Last 7 days</h3>
            <p className="text-[11px] text-[#8b949e]">Daily topics &amp; study sessions</p>
          </div>
          <span className="text-[11px] font-mono text-[#8b949e] bg-[#0d1117] border border-[#30363d] px-2 py-0.5 rounded-full">
            7d pulse
          </span>
        </div>
        <div className="flex items-end justify-between gap-2 h-24 pt-2">
          {last7Days.map((day) => {
            const heightPct = day.score > 0 ? Math.max(14, Math.round((day.score / maxBarScore) * 100)) : 6;
            return (
              <div key={day.key} className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full flex items-end justify-center h-16">
                  <div
                    title={`${day.label}: ${day.topics} topics, ${day.minutes}m${day.hasDsa ? ' + Java DSA' : ''}`}
                    style={{ height: `${heightPct}%` }}
                    className={`w-full max-w-[24px] rounded-t-sm transition-all duration-300 ${
                      day.score > 0
                        ? day.isToday
                          ? 'bg-[#39d353]'
                          : 'bg-[#26a641]'
                        : 'bg-[#21262d]'
                    }`}
                  />
                </div>
                <span className={`text-[10px] font-mono ${day.isToday ? 'text-[#58a6ff] font-semibold' : 'text-[#8b949e]'}`}>
                  {day.label.split(' ')[1] || day.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* GitHub Contribution Graph */}
      <div className="lg:col-span-7 bg-[#161b22] border border-[#30363d] rounded-md p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-xs font-semibold text-[#e6edf3]">12-week contributions</h3>
            <p className="text-[11px] text-[#8b949e]">Checked topics, logs &amp; Java DSA days</p>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-[10px] text-[#8b949e]">
            <span>Less</span>
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#161b22] border border-[#30363d]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#0e4429]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#006d32]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#26a641]" />
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#39d353]" />
            <span>More</span>
          </div>
        </div>

        <div className="overflow-x-auto no-scrollbar pb-1">
          <div className="inline-flex gap-1 min-w-full justify-between">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1">
                {week.map((cell) => (
                  <div
                    key={cell.key}
                    title={`${cell.label}: ${cell.topics} topics, ${cell.minutes}m${cell.hasDsa ? ' • Java DSA' : ''}`}
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-[2px] transition-colors ${getCellClass(
                      cell.score,
                      cell.isToday
                    )}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

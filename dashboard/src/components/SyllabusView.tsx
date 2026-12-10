import React, { useState, useMemo } from 'react';
import {
  Search,
  Folder,
  CheckCircle2,
  Circle,
  ExternalLink,
  BookOpen,
  Wrench,
  Sparkles,
  CheckCheck,
  Pin,
} from 'lucide-react';
import { ROADMAP_PARTS } from '../data/roadmapData';
import { getLocalDateKey } from '../hooks/useTrackerState';
import type { TrackerState } from '../types/tracker';

interface SyllabusViewProps {
  state: TrackerState;
  activePartNumber: number;
  onSelectPart: (num: number) => void;
  partStats: {
    partNumber: number;
    total: number;
    done: number;
    pct: number;
    status: string;
  }[];
  onToggleItem: (id: string) => void;
  onSetItemsCompleted: (ids: string[], completed: boolean) => void;
  onToggleQueueItem: (id: string) => void;
}

export const SyllabusView: React.FC<SyllabusViewProps> = ({
  state,
  activePartNumber,
  onSelectPart,
  partStats,
  onToggleItem,
  onSetItemsCompleted,
  onToggleQueueItem,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');

  const todayKey = getLocalDateKey();
  const part = ROADMAP_PARTS.find((p) => p.number === activePartNumber) || ROADMAP_PARTS[0];
  const stat = partStats.find((s) => s.partNumber === part.number) || {
    done: 0,
    total: 0,
    pct: 0,
    status: 'Not started',
  };

  const isCompletedToday = (id: string) => {
    const iso = state.completedItems[id];
    if (!iso) return false;
    return getLocalDateKey(new Date(iso)) === todayKey;
  };

  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase();
    return part.sections
      .map((sec) => {
        const items = sec.items.filter((item) => {
          const isDone = Boolean(state.completedItems[item.id]);
          if (filter === 'todo' && isDone) return false;
          if (filter === 'done' && !isDone) return false;
          if (q && !item.text.toLowerCase().includes(q) && !(item.group || '').toLowerCase().includes(q)) {
            return false;
          }
          return true;
        });
        return { ...sec, items };
      })
      .filter((sec) => sec.items.length > 0);
  }, [part, state.completedItems, search, filter]);

  const filteredAssignments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return part.assignments.filter((a) => {
      const isDone = Boolean(state.completedItems[a.id]);
      if (filter === 'todo' && isDone) return false;
      if (filter === 'done' && !isDone) return false;
      if (q && !a.text.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [part, state.completedItems, search, filter]);

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Mobile Horizontal Part Selector */}
      <div className="lg:hidden -mx-4 px-4 overflow-x-auto no-scrollbar">
        <div className="inline-flex gap-2 pb-1">
          {ROADMAP_PARTS.map((p) => {
            const st = partStats.find((s) => s.partNumber === p.number);
            const active = p.number === part.number;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPart(p.number)}
                className={`shrink-0 px-3 py-1.5 rounded-md border text-left transition-colors ${
                  active
                    ? 'bg-[#1f6feb]/15 border-[#58a6ff] text-[#e6edf3]'
                    : 'bg-[#161b22] border-[#30363d] text-[#8b949e]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold">P{p.number}</span>
                  <span className="text-[10px] font-mono text-[#3fb950]">{st?.pct || 0}%</span>
                </div>
                <div className="text-xs font-medium truncate max-w-[130px]">{p.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0">
        <div className="sticky top-28 bg-[#161b22] border border-[#30363d] rounded-md p-2 max-h-[calc(100vh-8rem)] overflow-y-auto space-y-0.5">
          {ROADMAP_PARTS.map((p) => {
            const st = partStats.find((s) => s.partNumber === p.number);
            const active = p.number === part.number;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPart(p.number)}
                className={`w-full text-left px-2.5 py-2 rounded-md transition-colors flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-[#21262d] text-[#e6edf3] font-medium'
                    : 'hover:bg-[#1c2128] text-[#8b949e] hover:text-[#e6edf3]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-[#8b949e]">PART {p.number}</span>
                    {p.priority === 'High' && <span className="w-1.5 h-1.5 rounded-full bg-[#f85149]" />}
                  </div>
                  <div className="text-xs truncate">{p.title}</div>
                </div>
                <span
                  className={`text-[11px] font-mono shrink-0 ${
                    st?.pct === 100 ? 'text-[#3fb950]' : 'text-[#8b949e]'
                  }`}
                >
                  {st?.pct || 0}%
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 space-y-4">
        <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-[#58a6ff] bg-[#1f6feb]/10 border border-[#58a6ff]/30 px-2 py-0.5 rounded-full">
                  PART {part.number}
                </span>
                <span className="text-xs font-mono text-[#8b949e] inline-flex items-center gap-1">
                  <Folder className="w-3.5 h-3.5" />
                  {part.folder}
                </span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    part.priority === 'High'
                      ? 'bg-[#f85149]/10 border-[#f85149]/30 text-[#f85149]'
                      : part.priority === 'Medium'
                      ? 'bg-[#d29922]/10 border-[#d29922]/30 text-[#d29922]'
                      : 'bg-[#3fb950]/10 border-[#3fb950]/30 text-[#3fb950]'
                  }`}
                >
                  {part.priority} Priority
                </span>
              </div>
              <h1 className="text-lg sm:text-xl font-semibold text-[#e6edf3]">{part.title}</h1>
              {part.description && <p className="text-xs text-[#8b949e]">{part.description}</p>}
            </div>

            <div className="text-right shrink-0">
              <div className="text-xl font-semibold font-mono text-[#e6edf3]">{stat.pct}%</div>
              <div className="text-[11px] text-[#8b949e] font-mono">
                {stat.done}/{stat.total} done
              </div>
            </div>
          </div>

          <div className="h-1.5 w-full bg-[#21262d] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#3fb950] rounded-full transition-all duration-300"
              style={{ width: `${stat.pct}%` }}
            />
          </div>

          {part.note && (
            <div className="rounded-md bg-[#0d1117] border border-[#30363d] px-3 py-2 text-xs text-[#8b949e] flex items-start gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#58a6ff] shrink-0 mt-0.5" />
              <span>{part.note.replace(/\*\*/g, '')}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-1">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#8b949e] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Search topics in Part ${part.number}...`}
                className="w-full rounded-md bg-[#0d1117] border border-[#30363d] pl-8 pr-3 py-1.5 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
            <div className="flex gap-1">
              {(['all', 'todo', 'done'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize border transition-colors ${
                    filter === f
                      ? 'bg-[#21262d] border-[#58a6ff] text-[#e6edf3]'
                      : 'bg-[#0d1117] border-[#30363d] text-[#8b949e] hover:text-[#e6edf3]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sections */}
        {filteredSections.map((sec) => {
          const secDone = sec.items.filter((i) => Boolean(state.completedItems[i.id])).length;
          const allSecDone = secDone === sec.items.length && sec.items.length > 0;
          let lastGroup: string | undefined = undefined;

          return (
            <div key={sec.id} className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#30363d]">
                <div>
                  <h2 className="text-sm font-semibold text-[#e6edf3]">{sec.title}</h2>
                  <p className="text-[11px] font-mono text-[#8b949e]">
                    {secDone}/{sec.items.length} completed
                  </p>
                </div>
                <button
                  onClick={() =>
                    onSetItemsCompleted(
                      sec.items.map((i) => i.id),
                      !allSecDone
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[11px] text-[#e6edf3] transition-colors"
                >
                  <CheckCheck className="w-3.5 h-3.5 text-[#3fb950]" />
                  {allSecDone ? 'Uncheck all' : 'Complete section'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {sec.items.map((item) => {
                  const checked = Boolean(state.completedItems[item.id]);
                  const today = isCompletedToday(item.id);
                  const showGroupHeader = item.group && item.group !== lastGroup;
                  lastGroup = item.group;

                  return (
                    <React.Fragment key={item.id}>
                      {showGroupHeader && (
                        <div className="sm:col-span-2 pt-2 pb-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#58a6ff]">
                          {item.group}
                        </div>
                      )}
                      <div
                        className={`flex items-start gap-2 p-2 rounded-md border text-left transition-colors ${
                          checked
                            ? 'bg-[#238636]/10 border-[#3fb950]/25 text-[#8b949e]'
                            : 'bg-[#0d1117] hover:bg-[#1c2128] border-[#30363d] text-[#e6edf3]'
                        }`}
                      >
                        <button
                          onClick={() => onToggleItem(item.id)}
                          className="flex items-start gap-2 flex-1 min-w-0 text-left"
                        >
                          {checked ? (
                            <CheckCircle2 className="w-4 h-4 text-[#3fb950] shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#484f58] shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                            <span className={`text-xs leading-snug ${checked ? 'line-through' : ''}`}>
                              {item.text.replace(/`/g, '')}
                            </span>
                            {today && (
                              <span className="shrink-0 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#1f6feb]/20 text-[#58a6ff]">
                                Today
                              </span>
                            )}
                          </div>
                        </button>
                        <button
                          onClick={() => onToggleQueueItem(item.id)}
                          title={state.todayQueue.includes(item.id) ? 'Unpin from Today Queue' : 'Pin to Today Queue'}
                          className={`p-1 rounded transition-colors shrink-0 ${
                            state.todayQueue.includes(item.id)
                              ? 'text-indigo-400 bg-indigo-500/15'
                              : 'text-slate-600 hover:text-slate-300'
                          }`}
                        >
                          <Pin className="w-3 h-3" />
                        </button>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Practical Assignments */}
        {filteredAssignments.length > 0 && (
          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[#d29922]">
              <Wrench className="w-4 h-4" />
              <h2 className="text-sm font-semibold text-[#e6edf3]">Practical Assignments &amp; Projects</h2>
            </div>
            <div className="space-y-1.5">
              {filteredAssignments.map((a) => {
                const checked = Boolean(state.completedItems[a.id]);
                return (
                  <button
                    key={a.id}
                    onClick={() => onToggleItem(a.id)}
                    className={`w-full flex items-start gap-2.5 p-2.5 rounded-md border text-left transition-colors ${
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
                    <span className={`text-xs ${checked ? 'line-through' : ''}`}>
                      {a.text.replace(/\*\*/g, '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Resources */}
        {part.resources.length > 0 && (
          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-[#58a6ff]">
              <BookOpen className="w-4 h-4" />
              <h2 className="text-sm font-semibold text-[#e6edf3]">Learning Resources</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {part.resources.map((res, idx) =>
                res.url ? (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-start justify-between gap-2 p-2.5 rounded-md bg-[#0d1117] hover:bg-[#1c2128] border border-[#30363d] hover:border-[#58a6ff]/50 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#58a6ff] truncate">{res.title}</div>
                      {res.note && <div className="text-[11px] text-[#8b949e] mt-0.5">{res.note}</div>}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#8b949e] shrink-0 mt-0.5" />
                  </a>
                ) : (
                  <div
                    key={idx}
                    className="p-2.5 rounded-md bg-[#0d1117] border border-[#30363d] text-xs text-[#e6edf3]"
                  >
                    <div>{res.title}</div>
                    {res.note && <div className="text-[11px] text-[#8b949e] mt-0.5">{res.note}</div>}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

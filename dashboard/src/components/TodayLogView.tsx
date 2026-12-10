import React, { useState, useMemo } from 'react';
import {
  Plus,
  Clock,
  CheckCircle2,
  Trash2,
  ExternalLink,
  Copy,
  Check,
  Terminal,
  Code2,
  Search,
} from 'lucide-react';
import { ROADMAP_PARTS } from '../data/roadmapData';
import type { LearningLogEntry, TrackerState } from '../types/tracker';

interface TodayLogViewProps {
  state: TrackerState;
  todayKey: string;
  todayItemsDetailed: {
    id: string;
    text: string;
    partNumber: number;
    partTitle: string;
    context: string;
    completedAt: string;
  }[];
  onAddLog: (entry: Omit<LearningLogEntry, 'id' | 'createdAt'>) => void;
  onDeleteLog: (id: string) => void;
  onToggleItem: (id: string) => void;
  onToggleDsaToday: () => void;
}

export const TodayLogView: React.FC<TodayLogViewProps> = ({
  state,
  todayKey,
  todayItemsDetailed,
  onAddLog,
  onDeleteLog,
  onToggleItem,
  onToggleDsaToday,
}) => {
  const [date, setDate] = useState(todayKey);
  const [partNumber, setPartNumber] = useState<number>(1);
  const [summary, setSummary] = useState('');
  const [minutes, setMinutes] = useState<number>(45);
  const [link, setLink] = useState('');
  const [commitType, setCommitType] = useState<'learn' | 'build' | 'fix' | 'eval'>('learn');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedTable, setCopiedTable] = useState(false);

  const selectedPart = ROADMAP_PARTS.find((p) => p.number === partNumber);
  const folderSlug = selectedPart?.folder.replace(/^\d+-/, '').replace(/\/$/, '') || 'ai';
  const generatedCommit = summary.trim()
    ? `${commitType}(${folderSlug}): ${summary.trim().toLowerCase()}`
    : `${commitType}(${folderSlug}): ...`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!summary.trim()) return;
    onAddLog({
      date,
      partNumber,
      partLabel: `Part ${partNumber} — ${selectedPart?.title || ''}`,
      summary: summary.trim(),
      minutes: Number(minutes) || 0,
      link: link.trim() || undefined,
      commitMsg: generatedCommit,
    });
    setSummary('');
    setLink('');
  };

  const filteredLogs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.logs;
    return state.logs.filter(
      (l) =>
        l.summary.toLowerCase().includes(q) ||
        l.partLabel.toLowerCase().includes(q) ||
        l.date.includes(q)
    );
  }, [state.logs, search]);

  const copyCommit = (id: string, msg: string) => {
    navigator.clipboard.writeText(msg);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const exportLogTable = () => {
    const rows = state.logs
      .map((l) => `| ${l.date} | Part ${l.partNumber} | ${l.summary} (${l.minutes}m) | ${l.link || '-'} |`)
      .join('\n');
    const md = `| Date | Part | What I learned / built | Link |\n|------|------|-----------------------|------|\n${rows}`;
    navigator.clipboard.writeText(md);
    setCopiedTable(true);
    setTimeout(() => setCopiedTable(false), 2000);
  };

  const dsaDoneToday = Boolean(state.dsaDays[todayKey]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#e6edf3]">Today &amp; Learning Log</h1>
          <p className="text-xs text-[#8b949e]">Log what you studied or built today</p>
        </div>
        <button
          onClick={onToggleDsaToday}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium transition-colors self-start sm:self-auto ${
            dsaDoneToday
              ? 'bg-[#238636]/15 border-[#3fb950]/40 text-[#3fb950]'
              : 'bg-[#21262d] hover:bg-[#30363d] border-[#30363d] text-[#e6edf3]'
          }`}
        >
          <Code2 className="w-3.5 h-3.5" />
          {dsaDoneToday ? 'Java DSA Done Today ✓' : 'Mark Java DSA Today'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3.5 self-start"
        >
          <div className="flex items-center justify-between border-b border-[#30363d] pb-2.5">
            <h2 className="text-xs font-semibold text-[#e6edf3]">New Learning Entry</h2>
            <span className="text-[11px] font-mono text-[#8b949e]">{date}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] text-[#8b949e] mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 text-xs text-[#e6edf3] focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#8b949e] mb-1">Minutes</label>
              <input
                type="number"
                min={5}
                max={600}
                step={5}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 text-xs text-[#e6edf3] font-mono focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] text-[#8b949e] mb-1">Roadmap Part</label>
            <select
              value={partNumber}
              onChange={(e) => setPartNumber(Number(e.target.value))}
              className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 text-xs text-[#e6edf3] focus:outline-none focus:border-[#58a6ff]"
            >
              {ROADMAP_PARTS.map((p) => (
                <option key={p.id} value={p.number}>
                  Part {p.number}: {p.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] text-[#8b949e] mb-1">What I learned / built</label>
            <textarea
              rows={3}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="e.g., Implemented recursive chunking + FAISS retrieval in 07-rag/"
              className="w-full rounded-md bg-[#0d1117] border border-[#30363d] p-2.5 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-[11px] text-[#8b949e] mb-1">Commit type</label>
              <div className="flex gap-1">
                {(['learn', 'build', 'fix', 'eval'] as const).map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setCommitType(t)}
                    className={`flex-1 py-1 rounded-md text-[11px] font-mono border transition-colors ${
                      commitType === t
                        ? 'bg-[#1f6feb]/20 border-[#58a6ff] text-[#58a6ff]'
                        : 'bg-[#0d1117] border-[#30363d] text-[#8b949e]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-[11px] text-[#8b949e] mb-1">Link (optional)</label>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-md bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
              />
            </div>
          </div>

          <div className="rounded-md bg-[#0d1117] border border-[#30363d] px-2.5 py-1.5 flex items-center gap-2 text-[11px] font-mono text-[#8b949e]">
            <Terminal className="w-3.5 h-3.5 text-[#58a6ff] shrink-0" />
            <span className="truncate">{generatedCommit}</span>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-1.5 py-2 rounded-md bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Save Session
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4">
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="text-xs font-semibold text-[#e6edf3]">
                Topics Completed Today ({todayItemsDetailed.length})
              </h2>
              <span className="text-[11px] font-mono text-[#3fb950]">Auto-tracked</span>
            </div>
            {todayItemsDetailed.length === 0 ? (
              <p className="text-xs text-[#8b949e] py-2">
                Tick any topic in Syllabus, Projects, or Interview and it appears here with a timestamp.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {todayItemsDetailed.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-[#0d1117] border border-[#30363d]"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <button
                        onClick={() => onToggleItem(item.id)}
                        className="text-[#3fb950] hover:opacity-80 shrink-0"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="min-w-0">
                        <p className="text-xs text-[#e6edf3] truncate">{item.text}</p>
                        <p className="text-[10px] text-[#8b949e] truncate">
                          {item.partNumber > 0 ? `Part ${item.partNumber} · ` : ''}
                          {item.context}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#8b949e] shrink-0">
                      {new Date(item.completedAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#161b22] border border-[#30363d] rounded-md p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h2 className="text-xs font-semibold text-[#e6edf3]">
                Learning Log ({state.logs.length})
              </h2>
              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-48">
                  <Search className="w-3.5 h-3.5 text-[#8b949e] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Filter logs..."
                    className="w-full rounded-md bg-[#0d1117] border border-[#30363d] pl-8 pr-2.5 py-1 text-xs text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
                  />
                </div>
                {state.logs.length > 0 && (
                  <button
                    onClick={exportLogTable}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-xs text-[#e6edf3] shrink-0"
                  >
                    {copiedTable ? <Check className="w-3.5 h-3.5 text-[#3fb950]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{copiedTable ? 'Copied' : 'Markdown'}</span>
                  </button>
                )}
              </div>
            </div>

            {filteredLogs.length === 0 ? (
              <p className="text-xs text-[#8b949e] py-5 text-center">No log entries yet.</p>
            ) : (
              <div className="space-y-2">
                {filteredLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 rounded-md bg-[#0d1117] border border-[#30363d] space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-mono text-[#58a6ff]">{log.date}</span>
                        <span className="text-[11px] text-[#8b949e]">{log.partLabel}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8b949e]">
                          <Clock className="w-3 h-3" />
                          {log.minutes}m
                        </span>
                        <button
                          onClick={() => onDeleteLog(log.id)}
                          className="text-[#8b949e] hover:text-[#f85149] p-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#e6edf3] leading-relaxed">{log.summary}</p>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                      {log.commitMsg && (
                        <button
                          onClick={() => copyCommit(log.id, log.commitMsg!)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#8b949e] hover:text-[#e6edf3] bg-[#161b22] border border-[#30363d] px-2 py-0.5 rounded max-w-full"
                        >
                          {copiedId === log.id ? (
                            <Check className="w-3 h-3 text-[#3fb950] shrink-0" />
                          ) : (
                            <Copy className="w-3 h-3 shrink-0" />
                          )}
                          <span className="truncate">{log.commitMsg}</span>
                        </button>
                      )}
                      {log.link && (
                        <a
                          href={log.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-[#58a6ff] hover:underline"
                        >
                          Link
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

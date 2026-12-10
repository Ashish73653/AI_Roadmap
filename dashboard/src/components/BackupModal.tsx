import React, { useState } from 'react';
import { X, Download, Upload, Copy, Check, Trash2, Target } from 'lucide-react';
import type { TrackerState } from '../types/tracker';
import { ROADMAP_PARTS } from '../data/roadmapData';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: TrackerState;
  partStats: { partNumber: number; total: number; done: number; pct: number; status: string }[];
  onImport: (json: string) => boolean;
  onReset: () => void;
  onChangeGoal: (minutes: number) => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({
  isOpen,
  onClose,
  state,
  partStats,
  onImport,
  onReset,
  onChangeGoal,
}) => {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-roadmap-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const ok = onImport(importText.trim());
    if (ok) {
      setStatusMsg({ type: 'ok', text: 'Progress restored successfully.' });
      setImportText('');
    } else {
      setStatusMsg({ type: 'err', text: 'Invalid JSON backup format.' });
    }
  };

  const handleCopyMarkdown = () => {
    const statusEmoji = (s: string) =>
      s === 'Completed' ? '✅ Completed' : s === 'In progress' ? '🟨 In progress' : '⬜ Not started';

    const overviewRows = ROADMAP_PARTS.map((p) => {
      const st = partStats.find((s) => s.partNumber === p.number);
      return `| ${p.number} | ${p.title} | ${p.priority} | ${p.type} | ${statusEmoji(st?.status || 'Not started')} (${st?.pct || 0}%) |`;
    }).join('\n');

    const logRows =
      state.logs.length > 0
        ? state.logs
            .map((l) => `| ${l.date} | Part ${l.partNumber} | ${l.summary} (${l.minutes}m) | ${l.link || '-'} |`)
            .join('\n')
        : '| | | | |';

    const md = `## 📊 Progress Overview\n\n| # | Part | Priority | Type | Status |\n|---|------|----------|------|--------|\n${overviewRows}\n\n## 📝 Learning Log\n\n| Date | Part | What I learned / built | Link |\n|------|------|-----------------------|------|\n${logRows}\n`;

    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-[#161b22] border border-[#30363d] rounded-lg shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#30363d]">
          <h2 className="text-sm font-semibold text-[#e6edf3]">Settings &amp; Data Export</h2>
          <button onClick={onClose} className="p-1 rounded-md text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d]">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto">
          <div className="bg-[#0d1117] border border-[#30363d] rounded-md p-3.5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-xs font-medium text-[#e6edf3]">
                <Target className="w-3.5 h-3.5 text-[#58a6ff]" />
                Daily Study Goal
              </div>
              <span className="text-xs font-mono text-[#58a6ff]">{state.dailyGoalMinutes} min/day</span>
            </div>
            <input
              type="range"
              min={15}
              max={240}
              step={15}
              value={state.dailyGoalMinutes}
              onChange={(e) => onChangeGoal(Number(e.target.value))}
              className="w-full accent-[#238636] cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8b949e]">Export &amp; Backup</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleDownloadJson}
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-[#238636] hover:bg-[#2ea043] text-white text-xs font-medium transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download JSON
              </button>
              <button
                onClick={handleCopyMarkdown}
                className="flex items-center justify-center gap-2 px-3 py-2 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#e6edf3] text-xs font-medium transition-colors"
              >
                {copiedMd ? <Check className="w-3.5 h-3.5 text-[#3fb950]" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedMd ? 'Copied Markdown' : 'Copy README Tables'}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8b949e]">Restore from JSON</h3>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste exported JSON backup..."
              rows={3}
              className="w-full rounded-md bg-[#0d1117] border border-[#30363d] p-2.5 text-xs font-mono text-[#e6edf3] placeholder:text-[#6e7681] focus:outline-none focus:border-[#58a6ff]"
            />
            <button
              onClick={handleImport}
              disabled={!importText.trim()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] disabled:opacity-40 text-[#e6edf3] text-xs font-medium"
            >
              <Upload className="w-3.5 h-3.5" />
              Restore Backup
            </button>
            {statusMsg && (
              <p className={`text-xs ${statusMsg.type === 'ok' ? 'text-[#3fb950]' : 'text-[#f85149]'}`}>
                {statusMsg.text}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-[#30363d] flex items-center justify-between">
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="flex items-center gap-1.5 text-xs text-[#f85149] hover:underline"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Reset all progress
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#f85149]">Confirm reset?</span>
                <button
                  onClick={() => {
                    onReset();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="px-2.5 py-1 rounded-md bg-[#da3633] text-white text-xs font-medium"
                >
                  Reset
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-md bg-[#21262d] border border-[#30363d] text-[#e6edf3] text-xs"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

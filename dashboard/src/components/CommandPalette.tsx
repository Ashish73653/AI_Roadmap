import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  BookOpen,
  CheckCircle2,
  Circle,
  Zap,
  Wand2,
  CalendarDays,
  Code2,
  X,
} from 'lucide-react';
import { ROADMAP_PARTS } from '../data/roadmapData';
import type { NavTab } from '../types/tracker';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  completedItems: Record<string, string>;
  onNavigate: (tab: NavTab) => void;
  onOpenPart: (partNumber: number) => void;
  onToggleItem: (id: string) => void;
  onToggleDsaToday: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  completedItems,
  onNavigate,
  onOpenPart,
  onToggleItem,
  onToggleDsaToday,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  const allTopics = useMemo(() => {
    const list: { id: string; text: string; partNumber: number; partTitle: string; section: string }[] = [];
    for (const part of ROADMAP_PARTS) {
      for (const sec of part.sections) {
        for (const item of sec.items) {
          list.push({
            id: item.id,
            text: item.text.replace(/`/g, ''),
            partNumber: part.number,
            partTitle: part.title,
            section: sec.title,
          });
        }
      }
    }
    return list;
  }, []);

  const matchedParts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ROADMAP_PARTS.slice(0, 5);
    return ROADMAP_PARTS.filter(
      (p) => p.title.toLowerCase().includes(q) || `part ${p.number}`.includes(q)
    ).slice(0, 5);
  }, [query]);

  const matchedTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allTopics
      .filter((t) => t.text.toLowerCase().includes(q) || t.section.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, allTopics]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#11151e] border border-white/[0.12] rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 760+ topics, jump to a Part, or run an action..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {/* Quick Actions */}
          {!query.trim() && (
            <div className="space-y-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Quick Actions
              </div>
              <button
                onClick={() => {
                  onNavigate('today');
                  onClose();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-200 text-left transition-colors"
              >
                <Zap className="w-4 h-4 text-indigo-400" />
                <span>Log Today&apos;s Study Session</span>
              </button>
              <button
                onClick={() => {
                  onNavigate('planner');
                  onClose();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-200 text-left transition-colors"
              >
                <CalendarDays className="w-4 h-4 text-cyan-400" />
                <span>Open Study Planner &amp; Focus Timer</span>
              </button>
              <button
                onClick={() => {
                  onToggleDsaToday();
                  onClose();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/[0.06] text-xs text-slate-200 text-left transition-colors"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>Toggle Java DSA Today</span>
              </button>
            </div>
          )}

          {/* Matched Topics */}
          {matchedTopics.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Topics (click to toggle)
              </div>
              {matchedTopics.map((t) => {
                const done = Boolean(completedItems[t.id]);
                return (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors"
                  >
                    <button
                      onClick={() => onToggleItem(t.id)}
                      className="flex items-center gap-2.5 flex-1 min-w-0 text-left"
                    >
                      {done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className={`text-xs truncate ${done ? 'line-through text-slate-400' : 'text-slate-100'}`}>
                          {t.text}
                        </div>
                        <div className="text-[10px] text-slate-500 truncate">
                          Part {t.partNumber} · {t.section}
                        </div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        onOpenPart(t.partNumber);
                        onClose();
                      }}
                      className="text-[10px] font-mono text-indigo-400 hover:underline shrink-0 px-2 py-1"
                    >
                      Open P{t.partNumber} →
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Matched Parts */}
          {matchedParts.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Syllabus Parts
              </div>
              {matchedParts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onOpenPart(p.number);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.06] text-left transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="text-xs text-slate-200 truncate">
                      Part {p.number}: {p.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">{p.folder}</span>
                </button>
              ))}
            </div>
          )}

          {query.trim() && matchedTopics.length === 0 && matchedParts.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-500">
              <Wand2 className="w-4 h-4 mx-auto mb-1.5 opacity-50" />
              No matching topics or parts found for &ldquo;{query}&rdquo;
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import type { User } from '@supabase/supabase-js';
import type { TrackerState, LearningLogEntry, ProjectStage } from '../types/tracker';
import { supabase } from '../lib/supabase';
import {
  ROADMAP_PARTS,
  PRODUCTION_CHECKLIST,
  INTERVIEW_AREAS,
  INTERVIEW_PRACTICE_QUESTIONS,
  MASTER_CHECKLIST,
} from '../data/roadmapData';

const STORAGE_KEY = 'ai_roadmap_tracker_v1';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_STATE: TrackerState = {
  version: 1,
  completedItems: {},
  projectStages: {},
  logs: [],
  dsaDays: {},
  dailyGoalMinutes: 60,
};

function loadState(): TrackerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<TrackerState>;
    return {
      version: 1,
      completedItems: parsed.completedItems || {},
      projectStages: parsed.projectStages || {},
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
      dsaDays: parsed.dsaDays || {},
      dailyGoalMinutes: typeof parsed.dailyGoalMinutes === 'number' ? parsed.dailyGoalMinutes : 60,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useTrackerState() {
  const [state, setState] = useState<TrackerState>(loadState);
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const skipNextRemotePush = useRef(false);

  // Persist locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  // Listen to Supabase auth changes
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Pull & merge remote state when user signs in
  useEffect(() => {
    if (!supabase || !user) {
      setSyncStatus('local');
      return;
    }

    let cancelled = false;
    (async () => {
      setSyncStatus('syncing');
      const [{ data: remoteState, error: stateErr }, { data: remoteLogs, error: logsErr }] =
        await Promise.all([
          supabase.from('roadmap_state').select('*').eq('user_id', user.id).maybeSingle(),
          supabase
            .from('learning_logs')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false }),
        ]);

      if (cancelled) return;
      if (stateErr || logsErr) {
        setSyncStatus('error');
        return;
      }

      skipNextRemotePush.current = true;
      setState((prev) => {
        const mergedCompleted = {
          ...(remoteState?.completed_items || {}),
          ...prev.completedItems,
        };
        const mergedProjects = {
          ...(remoteState?.project_stages || {}),
          ...prev.projectStages,
        };
        const mergedDsa = {
          ...(remoteState?.dsa_days || {}),
          ...prev.dsaDays,
        };

        const mappedRemoteLogs: LearningLogEntry[] = (remoteLogs || []).map((r) => ({
          id: r.id,
          date: r.date,
          partNumber: r.part_number,
          partLabel: r.part_label,
          summary: r.summary,
          minutes: r.minutes,
          link: r.link || undefined,
          commitMsg: r.commit_msg || undefined,
          createdAt: r.created_at,
        }));

        const logMap = new Map<string, LearningLogEntry>();
        for (const l of mappedRemoteLogs) logMap.set(l.id, l);
        for (const l of prev.logs) logMap.set(l.id, l);
        const mergedLogs = Array.from(logMap.values()).sort((a, b) =>
          b.createdAt.localeCompare(a.createdAt)
        );

        return {
          version: 1,
          completedItems: mergedCompleted,
          projectStages: mergedProjects,
          dsaDays: mergedDsa,
          dailyGoalMinutes: remoteState?.daily_goal_minutes ?? prev.dailyGoalMinutes,
          logs: mergedLogs,
        };
      });
      setSyncStatus('synced');
    })();

    return () => {
      cancelled = true;
    };
  }, [user]);

  // Debounced push of roadmap_state to Supabase
  useEffect(() => {
    if (!supabase || !user) return;
    if (skipNextRemotePush.current) {
      skipNextRemotePush.current = false;
      return;
    }

    const timer = setTimeout(async () => {
      if (!supabase) return;
      setSyncStatus('syncing');
      const { error } = await supabase.from('roadmap_state').upsert({
        user_id: user.id,
        completed_items: state.completedItems,
        project_stages: state.projectStages,
        dsa_days: state.dsaDays,
        daily_goal_minutes: state.dailyGoalMinutes,
        updated_at: new Date().toISOString(),
      });
      setSyncStatus(error ? 'error' : 'synced');
    }, 600);

    return () => clearTimeout(timer);
  }, [state.completedItems, state.projectStages, state.dsaDays, state.dailyGoalMinutes, user]);

  const toggleItem = useCallback((id: string) => {
    setState((prev) => {
      const nextCompleted = { ...prev.completedItems };
      if (nextCompleted[id]) {
        delete nextCompleted[id];
      } else {
        nextCompleted[id] = new Date().toISOString();
      }
      return { ...prev, completedItems: nextCompleted };
    });
  }, []);

  const setItemsCompleted = useCallback((ids: string[], completed: boolean) => {
    setState((prev) => {
      const nextCompleted = { ...prev.completedItems };
      const now = new Date().toISOString();
      for (const id of ids) {
        if (completed) {
          if (!nextCompleted[id]) nextCompleted[id] = now;
        } else {
          delete nextCompleted[id];
        }
      }
      return { ...prev, completedItems: nextCompleted };
    });
  }, []);

  const addLog = useCallback(
    (entry: Omit<LearningLogEntry, 'id' | 'createdAt'>) => {
      const newEntry: LearningLogEntry = {
        ...entry,
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        logs: [newEntry, ...prev.logs],
      }));
      if (supabase && user) {
        supabase
          .from('learning_logs')
          .insert({
            id: newEntry.id,
            user_id: user.id,
            date: newEntry.date,
            part_number: newEntry.partNumber,
            part_label: newEntry.partLabel,
            summary: newEntry.summary,
            minutes: newEntry.minutes,
            link: newEntry.link || null,
            commit_msg: newEntry.commitMsg || null,
            created_at: newEntry.createdAt,
          })
          .then();
      }
    },
    [user]
  );

  const deleteLog = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        logs: prev.logs.filter((l) => l.id !== id),
      }));
      if (supabase && user) {
        supabase.from('learning_logs').delete().eq('id', id).eq('user_id', user.id).then();
      }
    },
    [user]
  );

  const setProjectStage = useCallback((projectId: string, stage: ProjectStage) => {
    setState((prev) => ({
      ...prev,
      projectStages: { ...prev.projectStages, [projectId]: stage },
    }));
  }, []);

  const toggleDsaDay = useCallback((dateKey: string) => {
    setState((prev) => {
      const next = { ...prev.dsaDays };
      if (next[dateKey]) {
        delete next[dateKey];
      } else {
        next[dateKey] = true;
      }
      return { ...prev, dsaDays: next };
    });
  }, []);

  const setDailyGoalMinutes = useCallback((minutes: number) => {
    setState((prev) => ({
      ...prev,
      dailyGoalMinutes: Math.max(15, Math.min(480, minutes)),
    }));
  }, []);

  const importState = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<TrackerState>;
      if (!parsed || typeof parsed !== 'object') return false;
      setState({
        version: 1,
        completedItems: parsed.completedItems || {},
        projectStages: parsed.projectStages || {},
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
        dsaDays: parsed.dsaDays || {},
        dailyGoalMinutes: typeof parsed.dailyGoalMinutes === 'number' ? parsed.dailyGoalMinutes : 60,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAll = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  const analytics = useMemo(() => {
    const todayKey = getLocalDateKey();
    const itemLookup: Record<string, { text: string; partNumber: number; partTitle: string; context: string }> = {};
    let totalSyllabusItems = 0;
    let completedSyllabusItems = 0;

    const partStats = ROADMAP_PARTS.map((part) => {
      let total = 0;
      let done = 0;
      for (const sec of part.sections) {
        for (const item of sec.items) {
          total++;
          totalSyllabusItems++;
          itemLookup[item.id] = {
            text: item.text,
            partNumber: part.number,
            partTitle: part.title,
            context: sec.title,
          };
          if (state.completedItems[item.id]) {
            done++;
            completedSyllabusItems++;
          }
        }
      }
      for (const a of part.assignments) {
        total++;
        totalSyllabusItems++;
        itemLookup[a.id] = {
          text: a.text,
          partNumber: part.number,
          partTitle: part.title,
          context: 'Practical Assignment',
        };
        if (state.completedItems[a.id]) {
          done++;
          completedSyllabusItems++;
        }
      }
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const status: 'Not started' | 'In progress' | 'Completed' =
        done === 0 ? 'Not started' : done >= total && total > 0 ? 'Completed' : 'In progress';
      return { partNumber: part.number, total, done, pct, status };
    });

    for (const item of PRODUCTION_CHECKLIST) {
      itemLookup[item.id] = { text: item.text, partNumber: 14, partTitle: 'Projects', context: 'Production Checklist' };
    }
    for (const area of INTERVIEW_AREAS) {
      itemLookup[area.id] = { text: area.area, partNumber: 15, partTitle: 'Interview Prep', context: 'Interview Area' };
    }
    for (const q of INTERVIEW_PRACTICE_QUESTIONS) {
      itemLookup[q.id] = { text: q.text, partNumber: 15, partTitle: 'Interview Prep', context: 'Project Explanation' };
    }
    for (const sec of MASTER_CHECKLIST) {
      for (const item of sec.items) {
        itemLookup[item.id] = { text: item.text, partNumber: 0, partTitle: 'Master Checklist', context: sec.title };
      }
    }

    const dailyActivity: Record<string, { topics: string[]; minutes: number; logs: LearningLogEntry[] }> = {};
    const ensureDay = (k: string) => {
      if (!dailyActivity[k]) dailyActivity[k] = { topics: [], minutes: 0, logs: [] };
      return dailyActivity[k];
    };

    for (const [id, iso] of Object.entries(state.completedItems)) {
      const d = new Date(iso);
      if (!isNaN(d.getTime())) {
        ensureDay(getLocalDateKey(d)).topics.push(id);
      }
    }

    for (const log of state.logs) {
      const day = ensureDay(log.date);
      day.logs.push(log);
      day.minutes += log.minutes || 0;
    }

    const todayData = dailyActivity[todayKey] || { topics: [], minutes: 0, logs: [] };
    const todayItemsDetailed = todayData.topics.map((id) => ({
      id,
      completedAt: state.completedItems[id],
      ...(itemLookup[id] || { text: id, partNumber: 0, partTitle: 'Roadmap', context: '' }),
    }));

    const hasActivity = (key: string) => {
      const d = dailyActivity[key];
      return Boolean((d && (d.topics.length > 0 || d.logs.length > 0)) || state.dsaDays[key]);
    };

    let streak = 0;
    const cursor = new Date();
    if (!hasActivity(getLocalDateKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (hasActivity(getLocalDateKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const totalMinutesLogged = state.logs.reduce((acc, l) => acc + (l.minutes || 0), 0);
    const activeDaysCount = Object.keys(dailyActivity).filter((k) => hasActivity(k)).length;
    const masterTotal = MASTER_CHECKLIST.reduce((acc, s) => acc + s.items.length, 0);
    const masterDone = MASTER_CHECKLIST.reduce(
      (acc, s) => acc + s.items.filter((i) => Boolean(state.completedItems[i.id])).length,
      0
    );
    const overallPct = totalSyllabusItems > 0 ? Math.round((completedSyllabusItems / totalSyllabusItems) * 100) : 0;

    return {
      todayKey,
      totalSyllabusItems,
      completedSyllabusItems,
      overallPct,
      partStats,
      dailyActivity,
      todayTopicsCount: todayData.topics.length,
      todayMinutes: todayData.minutes,
      todayLogs: todayData.logs,
      todayItemsDetailed,
      streak,
      totalMinutesLogged,
      activeDaysCount,
      masterTotal,
      masterDone,
      itemLookup,
    };
  }, [state]);

  return {
    state,
    analytics,
    user,
    syncStatus,
    toggleItem,
    setItemsCompleted,
    addLog,
    deleteLog,
    setProjectStage,
    toggleDsaDay,
    setDailyGoalMinutes,
    importState,
    resetAll,
  };
}

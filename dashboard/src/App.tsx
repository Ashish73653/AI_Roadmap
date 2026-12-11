import { useState, useEffect, useRef } from 'react';
import {
  LayoutDashboard,
  CalendarCheck2,
  CalendarDays,
  BookOpen,
  Rocket,
  GraduationCap,
  Settings,
  Flame,
  Cloud,
  CloudOff,
  GitBranch,
  Volume2,
  VolumeX,
  BellRing,
  X,
  Search,
  Download,
} from 'lucide-react';
import { useTrackerState } from './hooks/useTrackerState';
import { isSupabaseConfigured } from './lib/supabase';
import { playAlarmChime, triggerHaptic, sendBrowserNotification } from './utils/feedback';
import { OverviewView } from './components/OverviewView';
import { TodayLogView } from './components/TodayLogView';
import { PlannerView } from './components/PlannerView';
import { SyllabusView } from './components/SyllabusView';
import { ProjectsView } from './components/ProjectsView';
import { InterviewView } from './components/InterviewView';
import { BackupModal } from './components/BackupModal';
import { AuthModal } from './components/AuthModal';
import { ConfettiBurst } from './components/ConfettiBurst';
import { CommandPalette } from './components/CommandPalette';
import type { NavTab } from './types/tracker';

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'today', label: 'Today', icon: CalendarCheck2 },
  { id: 'planner', label: 'Planner', icon: CalendarDays },
  { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
  { id: 'projects', label: 'Projects', icon: Rocket },
  { id: 'interview', label: 'Interview', icon: GraduationCap },
];

export function App() {
  const {
    state,
    analytics,
    user,
    syncStatus,
    celebrationKey,
    toggleItem,
    setItemsCompleted,
    addLog,
    deleteLog,
    setProjectStage,
    toggleDsaDay,
    setDailyGoalMinutes,
    toggleQueueItem,
    setTodayQueue,
    updateDayPlan,
    setAlarm,
    toggleSound,
    importState,
    resetAll,
  } = useTrackerState();

  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [activePartNumber, setActivePartNumber] = useState<number>(1);
  const [backupOpen, setBackupOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [alarmRinging, setAlarmRinging] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> } | null>(null);
  const lastFiredMinute = useRef<string>('');

  // Capture PWA beforeinstallprompt event
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as unknown as { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> });
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    triggerHaptic(12);
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  // Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Daily study alarm checker
  useEffect(() => {
    if (!state.alarm.enabled) return;
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const minuteKey = `${analytics.todayKey}-${hhmm}`;
      if (hhmm === state.alarm.time && lastFiredMinute.current !== minuteKey) {
        lastFiredMinute.current = minuteKey;
        setAlarmRinging(true);
        triggerHaptic([200, 100, 200, 100, 300]);
        playAlarmChime(state.soundEnabled);
        sendBrowserNotification('AI Study Alarm', 'Time for your daily AI Engineering session!');
      }
    };
    const id = window.setInterval(check, 15000);
    return () => clearInterval(id);
  }, [state.alarm, state.soundEnabled, analytics.todayKey]);

  const handleNavigate = (tab: NavTab) => {
    triggerHaptic(8);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPart = (partNumber: number) => {
    triggerHaptic(8);
    setActivePartNumber(partNumber);
    setActiveTab('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 pb-20 lg:pb-10">
      <ConfettiBurst triggerKey={celebrationKey} />

      {/* Ringing Alarm Banner */}
      {alarmRinging && (
        <div className="bg-amber-500/15 border-b border-amber-500/40 px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-amber-200 font-medium">
            <BellRing className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>Study Alarm ({state.alarm.time}) — Time to build &amp; log your AI progress!</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setAlarmRinging(false);
                handleNavigate('planner');
              }}
              className="px-2.5 py-1 rounded-lg bg-amber-500 text-black text-xs font-semibold"
            >
              Start Focus
            </button>
            <button
              onClick={() => setAlarmRinging(false)}
              className="p-1 rounded-lg text-amber-200 hover:bg-amber-500/20"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#090b10]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            onClick={() => handleNavigate('overview')}
            className="flex items-center gap-2 text-left min-w-0"
          >
            <GitBranch className="w-4 h-4 text-indigo-400 shrink-0" />
            <span className="text-sm font-semibold text-white truncate">
              ai-engineer-journey
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono text-indigo-300 bg-indigo-500/10 border border-indigo-500/30 px-1.5 py-0.2 rounded-full">
              Lvl {analytics.level}
            </span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#11151e] hover:bg-white/[0.06] border border-white/[0.08] text-xs text-slate-400 hover:text-white transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/[0.06] text-slate-400">
                ⌘K
              </kbd>
            </button>
            {installPrompt && (
              <button
                onClick={handleInstallApp}
                title="Install App on Device"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Install</span>
              </button>
            )}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-[#11151e] border border-white/[0.08] text-xs font-mono text-white">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{analytics.streak}d</span>
            </div>
            <div className="px-2 py-1 rounded-lg bg-[#11151e] border border-white/[0.08] text-xs font-mono text-emerald-400">
              {analytics.overallPct}%
            </div>
            <button
              onClick={toggleSound}
              title={state.soundEnabled ? 'Mute sounds' : 'Enable sounds'}
              className="p-1.5 rounded-lg bg-[#11151e] hover:bg-white/[0.06] border border-white/[0.08] text-slate-300"
            >
              {state.soundEnabled ? (
                <Volume2 className="w-4 h-4 text-indigo-400" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-500" />
              )}
            </button>
            <button
              onClick={() => setAuthOpen(true)}
              title="Supabase Cloud Sync"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#11151e] hover:bg-white/[0.06] border border-white/[0.08] text-xs text-slate-200 transition-colors"
            >
              {isSupabaseConfigured && user ? (
                <Cloud className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              <span className="hidden sm:inline">
                {user ? 'Synced' : isSupabaseConfigured ? 'Sign in' : 'Local'}
              </span>
            </button>
            <button
              onClick={() => setBackupOpen(true)}
              title="Settings & Export"
              className="p-1.5 rounded-lg bg-[#11151e] hover:bg-white/[0.06] border border-white/[0.08] text-slate-300"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Underline Tabs */}
        <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-1 -mb-px">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 text-xs font-medium border-b-2 transition-colors ${
                    active
                      ? 'border-indigo-400 text-white'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-white/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.id === 'today' && analytics.todayTopicsCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono">
                      {analytics.todayTopicsCount}
                    </span>
                  )}
                  {item.id === 'planner' && state.todayQueue.length > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-mono">
                      {state.todayQueue.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5">
        {activeTab === 'overview' && (
          <OverviewView
            state={state}
            analytics={analytics}
            onNavigate={handleNavigate}
            onOpenPart={handleOpenPart}
            onToggleDsaToday={() => toggleDsaDay(analytics.todayKey)}
          />
        )}

        {activeTab === 'today' && (
          <TodayLogView
            state={state}
            todayKey={analytics.todayKey}
            todayItemsDetailed={analytics.todayItemsDetailed}
            onAddLog={addLog}
            onDeleteLog={deleteLog}
            onToggleItem={toggleItem}
            onToggleDsaToday={() => toggleDsaDay(analytics.todayKey)}
          />
        )}

        {activeTab === 'planner' && (
          <PlannerView
            state={state}
            todayKey={analytics.todayKey}
            itemLookup={analytics.itemLookup}
            onToggleItem={toggleItem}
            onToggleQueueItem={toggleQueueItem}
            onSetTodayQueue={setTodayQueue}
            onUpdateDayPlan={updateDayPlan}
            onSetAlarm={setAlarm}
            onAutoLog={addLog}
          />
        )}

        {activeTab === 'syllabus' && (
          <SyllabusView
            state={state}
            activePartNumber={activePartNumber}
            onSelectPart={setActivePartNumber}
            partStats={analytics.partStats}
            onToggleItem={toggleItem}
            onSetItemsCompleted={setItemsCompleted}
            onToggleQueueItem={toggleQueueItem}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsView
            state={state}
            onSetProjectStage={setProjectStage}
            onToggleItem={toggleItem}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewView state={state} onToggleItem={toggleItem} />
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#090b10]/95 backdrop-blur-md border-t border-white/[0.08] px-1 py-1 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`relative flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg transition-colors ${
                  active ? 'text-indigo-400' : 'text-slate-400'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-[10px] font-medium">{item.label}</span>
                {item.id === 'today' && analytics.todayTopicsCount > 0 && (
                  <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      <BackupModal
        isOpen={backupOpen}
        onClose={() => setBackupOpen(false)}
        state={state}
        partStats={analytics.partStats}
        onImport={importState}
        onReset={resetAll}
        onChangeGoal={setDailyGoalMinutes}
      />

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        user={user}
        syncStatus={syncStatus}
      />

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        completedItems={state.completedItems}
        onNavigate={handleNavigate}
        onOpenPart={handleOpenPart}
        onToggleItem={toggleItem}
        onToggleDsaToday={() => toggleDsaDay(analytics.todayKey)}
      />
    </div>
  );
}

export default App;

import { useState } from 'react';
import {
  LayoutDashboard,
  CalendarCheck2,
  BookOpen,
  Rocket,
  GraduationCap,
  Settings,
  Flame,
  Cloud,
  CloudOff,
  GitBranch,
} from 'lucide-react';
import { useTrackerState } from './hooks/useTrackerState';
import { isSupabaseConfigured } from './lib/supabase';
import { OverviewView } from './components/OverviewView';
import { TodayLogView } from './components/TodayLogView';
import { SyllabusView } from './components/SyllabusView';
import { ProjectsView } from './components/ProjectsView';
import { InterviewView } from './components/InterviewView';
import { BackupModal } from './components/BackupModal';
import { AuthModal } from './components/AuthModal';
import type { NavTab } from './types/tracker';

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'today', label: 'Today', icon: CalendarCheck2 },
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
    toggleItem,
    setItemsCompleted,
    addLog,
    deleteLog,
    setProjectStage,
    toggleDsaDay,
    setDailyGoalMinutes,
    importState,
    resetAll,
  } = useTrackerState();

  const [activeTab, setActiveTab] = useState<NavTab>('overview');
  const [activePartNumber, setActivePartNumber] = useState<number>(1);
  const [backupOpen, setBackupOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const handleNavigate = (tab: NavTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPart = (partNumber: number) => {
    setActivePartNumber(partNumber);
    setActiveTab('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] pb-20 lg:pb-10">
      {/* GitHub-style Header + Repo Tabs */}
      <header className="sticky top-0 z-30 bg-[#010409]/95 backdrop-blur-md border-b border-[#30363d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            onClick={() => handleNavigate('overview')}
            className="flex items-center gap-2 text-left min-w-0"
          >
            <GitBranch className="w-4 h-4 text-[#8b949e] shrink-0" />
            <span className="text-sm font-semibold text-[#e6edf3] truncate">
              ai-engineer-journey
            </span>
            <span className="hidden sm:inline-block text-[11px] font-mono text-[#8b949e] border border-[#30363d] px-1.5 py-0.2 rounded-full">
              main
            </span>
          </button>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md bg-[#161b22] border border-[#30363d] text-xs font-mono text-[#e6edf3]">
              <Flame className="w-3.5 h-3.5 text-[#d29922]" />
              <span>{analytics.streak}d</span>
            </div>
            <div className="px-2 py-1 rounded-md bg-[#161b22] border border-[#30363d] text-xs font-mono text-[#3fb950]">
              {analytics.overallPct}%
            </div>
            <button
              onClick={() => setAuthOpen(true)}
              title="Supabase Cloud Sync"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-xs text-[#e6edf3] transition-colors"
            >
              {isSupabaseConfigured && user ? (
                <Cloud className="w-3.5 h-3.5 text-[#3fb950]" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-[#8b949e]" />
              )}
              <span className="hidden sm:inline">
                {user ? 'Synced' : isSupabaseConfigured ? 'Sign in' : 'Local'}
              </span>
            </button>
            <button
              onClick={() => setBackupOpen(true)}
              title="Settings & Export"
              className="p-1.5 rounded-md bg-[#21262d] hover:bg-[#30363d] border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop GitHub Underline Tabs */}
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
                      ? 'border-[#f78166] text-[#e6edf3]'
                      : 'border-transparent text-[#8b949e] hover:text-[#e6edf3] hover:border-[#30363d]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                  {item.id === 'today' && analytics.todayTopicsCount > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full bg-[#238636]/20 text-[#3fb950] text-[10px] font-mono">
                      {analytics.todayTopicsCount}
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

        {activeTab === 'syllabus' && (
          <SyllabusView
            state={state}
            activePartNumber={activePartNumber}
            onSelectPart={setActivePartNumber}
            partStats={analytics.partStats}
            onToggleItem={toggleItem}
            onSetItemsCompleted={setItemsCompleted}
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
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#010409]/95 backdrop-blur-md border-t border-[#30363d] px-2 py-1 pb-[max(0.375rem,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-md transition-colors ${
                  active ? 'text-[#58a6ff]' : 'text-[#8b949e]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
                {item.id === 'today' && analytics.todayTopicsCount > 0 && (
                  <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#3fb950]" />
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
    </div>
  );
}

export default App;

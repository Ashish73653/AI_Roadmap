export type NavTab = 'overview' | 'today' | 'planner' | 'syllabus' | 'projects' | 'interview';

export type ProjectStage = 'Not started' | 'Planning' | 'Building' | 'Benchmarking' | 'Completed';

export interface LearningLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  partNumber: number;
  partLabel: string;
  summary: string;
  minutes: number;
  link?: string;
  commitMsg?: string;
  createdAt: string;
}

export interface DayPlan {
  partNumber: number;
  note: string;
}

export interface AlarmConfig {
  enabled: boolean;
  time: string; // HH:MM
}

export interface TrackerState {
  version: 1;
  /** Map of itemId -> ISO timestamp when completed */
  completedItems: Record<string, string>;
  /** Map of flagship project id -> stage */
  projectStages: Record<string, ProjectStage>;
  /** Daily learning log entries */
  logs: LearningLogEntry[];
  /** Dates (YYYY-MM-DD) where Java DSA was also practised */
  dsaDays: Record<string, boolean>;
  /** Daily target in minutes */
  dailyGoalMinutes: number;
  /** Topic IDs pinned to Today's Study Queue */
  todayQueue: string[];
  /** Weekly planner: Mon..Sun -> { partNumber, note } */
  weeklyPlan: Record<string, DayPlan>;
  /** Daily study reminder alarm */
  alarm: AlarmConfig;
  /** Sound effects enabled */
  soundEnabled: boolean;
}

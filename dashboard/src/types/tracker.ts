export type NavTab = 'overview' | 'today' | 'syllabus' | 'projects' | 'interview';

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
}

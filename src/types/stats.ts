export interface StreakData {
  habitId: string;
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate?: string;
}

export interface HeatmapEntry {
  date: string; // 'YYYY-MM-DD'
  count: number;
  total: number;
  ratio: number; // 0-1
}

export interface CompletionRate {
  habitId: string;
  last7Days: number;
  last30Days: number;
  allTime: number;
}

export interface DailyCompletion {
  date: string;
  completed: number;
  total: number;
}

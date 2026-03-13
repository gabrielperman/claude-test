export type FrequencyType = "daily" | "weekly";

export interface Category {
  id: string;
  name: string;
  color: string;
  createdAt: number;
  sortOrder: number;
}

export interface Habit {
  id: string;
  name: string;
  description?: string;
  icon: string;
  color: string;
  categoryId?: string;
  frequencyType: FrequencyType;
  /** JSON array of weekday indices 0-6 (0=Sun). Only used when frequencyType='weekly' */
  frequencyDays?: number[];
  reminderEnabled: boolean;
  reminderTime?: string; // 'HH:MM'
  createdAt: number;
  archivedAt?: number;
  sortOrder: number;
}

export interface HabitCompletion {
  id: string;
  habitId: string;
  date: string; // 'YYYY-MM-DD'
  completedAt: number;
  note?: string;
}

// Raw DB row shapes (snake_case from SQLite)
export interface HabitRow {
  id: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  category_id: string | null;
  frequency_type: FrequencyType;
  frequency_days: string | null; // JSON string
  reminder_enabled: number;
  reminder_time: string | null;
  created_at: number;
  archived_at: number | null;
  sort_order: number;
}

export interface CategoryRow {
  id: string;
  name: string;
  color: string;
  created_at: number;
  sort_order: number;
}

export interface CompletionRow {
  id: string;
  habit_id: string;
  date: string;
  completed_at: number;
  note: string | null;
}

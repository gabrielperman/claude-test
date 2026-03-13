import { create } from "zustand";
import { format, subDays } from "date-fns";
import type { StreakData, HeatmapEntry } from "../types/stats";
import { getHabitCompletionDates } from "../db/queries/stats";
import { getCompletionCountByDate } from "../db/queries/completions";
import { calculateStreaks } from "../utils/streakCalculator";

interface StatsStore {
  streaks: Record<string, StreakData>;
  heatmapData: HeatmapEntry[];
  isLoadingStats: boolean;

  loadStreaksForHabit: (habitId: string) => Promise<void>;
  loadHeatmap: (habitId?: string) => Promise<void>;
}

export const useStatsStore = create<StatsStore>((set) => ({
  streaks: {},
  heatmapData: [],
  isLoadingStats: false,

  loadStreaksForHabit: async (habitId) => {
    const dates = await getHabitCompletionDates(habitId);
    const streakData = calculateStreaks(habitId, dates);
    set((s) => ({
      streaks: { ...s.streaks, [habitId]: streakData },
    }));
  },

  loadHeatmap: async () => {
    set({ isLoadingStats: true });
    const today = format(new Date(), "yyyy-MM-dd");
    const start = format(subDays(new Date(), 364), "yyyy-MM-dd");

    const counts = await getCompletionCountByDate(start, today);
    const countMap: Record<string, number> = {};
    for (const { date, count } of counts) {
      countMap[date] = count;
    }

    // Build 365-day entries
    const entries: HeatmapEntry[] = [];
    for (let i = 364; i >= 0; i--) {
      const date = format(subDays(new Date(), i), "yyyy-MM-dd");
      const count = countMap[date] ?? 0;
      entries.push({ date, count, total: 1, ratio: count > 0 ? 1 : 0 });
    }

    set({ heatmapData: entries, isLoadingStats: false });
  },
}));

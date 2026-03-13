import { create } from "zustand";
import { format } from "date-fns";
import type { HabitCompletion } from "../types/habit";
import {
  getCompletionsForDate,
  insertCompletion,
  deleteCompletion,
} from "../db/queries/completions";

interface TrackingStore {
  /** Keyed by habitId for today's completions */
  completions: Record<string, HabitCompletion>;
  todayDate: string;

  loadToday: () => Promise<void>;
  toggleCompletion: (habitId: string) => Promise<void>;
}

export const useTrackingStore = create<TrackingStore>((set, get) => ({
  completions: {},
  todayDate: format(new Date(), "yyyy-MM-dd"),

  loadToday: async () => {
    const today = format(new Date(), "yyyy-MM-dd");
    const list = await getCompletionsForDate(today);
    const map: Record<string, HabitCompletion> = {};
    for (const c of list) {
      map[c.habitId] = c;
    }
    set({ completions: map, todayDate: today });
  },

  toggleCompletion: async (habitId) => {
    const { completions, todayDate } = get();
    const existing = completions[habitId];

    if (existing) {
      // Undo: remove optimistically
      const next = { ...completions };
      delete next[habitId];
      set({ completions: next });
      try {
        await deleteCompletion(habitId, todayDate);
      } catch {
        set({ completions }); // rollback
      }
    } else {
      // Complete: add optimistically
      const completion: HabitCompletion = {
        id: crypto.randomUUID(),
        habitId,
        date: todayDate,
        completedAt: Date.now(),
      };
      set({ completions: { ...completions, [habitId]: completion } });
      try {
        await insertCompletion(completion);
      } catch {
        set({ completions }); // rollback
      }
    }
  },
}));

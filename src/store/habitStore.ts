import { create } from "zustand";
import type { Habit, Category } from "../types/habit";
import {
  getAllHabits,
  insertHabit,
  updateHabit,
  deleteHabit,
  getAllCategories,
  insertCategory,
  updateCategory,
  deleteCategory,
} from "../db/queries/habits";

interface HabitStore {
  habits: Habit[];
  categories: Category[];
  isLoaded: boolean;

  loadAll: () => Promise<void>;
  addHabit: (habit: Habit) => Promise<void>;
  updateHabit: (id: string, patch: Partial<Habit>) => Promise<void>;
  archiveHabit: (id: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
  addCategory: (category: Category) => Promise<void>;
  updateCategory: (id: string, patch: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
}

export const useHabitStore = create<HabitStore>((set, get) => ({
  habits: [],
  categories: [],
  isLoaded: false,

  loadAll: async () => {
    const [habits, categories] = await Promise.all([getAllHabits(), getAllCategories()]);
    set({ habits, categories, isLoaded: true });
  },

  addHabit: async (habit) => {
    set((s) => ({ habits: [...s.habits, habit] }));
    try {
      await insertHabit(habit);
    } catch (err) {
      set((s) => ({ habits: s.habits.filter((h) => h.id !== habit.id) }));
      throw err;
    }
  },

  updateHabit: async (id, patch) => {
    const prev = get().habits.find((h) => h.id === id);
    set((s) => ({
      habits: s.habits.map((h) => (h.id === id ? { ...h, ...patch } : h)),
    }));
    try {
      await updateHabit(id, patch);
    } catch (err) {
      if (prev) {
        set((s) => ({ habits: s.habits.map((h) => (h.id === id ? prev : h)) }));
      }
      throw err;
    }
  },

  archiveHabit: async (id) => {
    const now = Date.now();
    const prev = get().habits.find((h) => h.id === id);
    set((s) => ({ habits: s.habits.filter((h) => h.id !== id) }));
    try {
      await updateHabit(id, { archivedAt: now });
    } catch (err) {
      if (prev) {
        set((s) => ({ habits: [...s.habits, prev] }));
      }
      throw err;
    }
  },

  deleteHabit: async (id) => {
    const prev = get().habits.find((h) => h.id === id);
    set((s) => ({ habits: s.habits.filter((h) => h.id !== id) }));
    try {
      await deleteHabit(id);
    } catch (err) {
      if (prev) {
        set((s) => ({ habits: [...s.habits, prev] }));
      }
      throw err;
    }
  },

  addCategory: async (category) => {
    set((s) => ({ categories: [...s.categories, category] }));
    try {
      await insertCategory(category);
    } catch (err) {
      set((s) => ({ categories: s.categories.filter((c) => c.id !== category.id) }));
      throw err;
    }
  },

  updateCategory: async (id, patch) => {
    const prev = get().categories.find((c) => c.id === id);
    set((s) => ({
      categories: s.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
    try {
      await updateCategory(id, patch);
    } catch (err) {
      if (prev) {
        set((s) => ({ categories: s.categories.map((c) => (c.id === id ? prev : c)) }));
      }
      throw err;
    }
  },

  deleteCategory: async (id) => {
    const prev = get().categories.find((c) => c.id === id);
    set((s) => ({ categories: s.categories.filter((c) => c.id !== id) }));
    try {
      await deleteCategory(id);
    } catch (err) {
      if (prev) {
        set((s) => ({ categories: [...s.categories, prev] }));
      }
      throw err;
    }
  },
}));

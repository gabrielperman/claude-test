import { create } from "zustand";

export type Page = "today" | "habits" | "stats" | "settings";
export type ModalType = "add-habit" | "edit-habit" | "add-category" | "category-manager" | "confirm-archive" | "confirm-delete" | null;
export type Theme = "light" | "dark" | "system";

interface UIStore {
  activePage: Page;
  activeModal: ModalType;
  editingHabitId: string | null;
  pendingActionHabitId: string | null;
  theme: Theme;
  toastMessage: string | null;

  setPage: (page: Page) => void;
  openModal: (modal: ModalType, habitId?: string) => void;
  closeModal: () => void;
  setTheme: (theme: Theme) => void;
  showToast: (message: string) => void;
  clearToast: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  activePage: "today",
  activeModal: null,
  editingHabitId: null,
  pendingActionHabitId: null,
  theme: "system",
  toastMessage: null,

  setPage: (page) => set({ activePage: page }),

  openModal: (modal, habitId) =>
    set({
      activeModal: modal,
      editingHabitId: modal === "edit-habit" ? (habitId ?? null) : null,
      pendingActionHabitId:
        modal === "confirm-archive" || modal === "confirm-delete"
          ? (habitId ?? null)
          : null,
    }),

  closeModal: () =>
    set({ activeModal: null, editingHabitId: null, pendingActionHabitId: null }),

  setTheme: (theme) => {
    set({ theme });
    applyTheme(theme);
  },

  showToast: (message) => set({ toastMessage: message }),
  clearToast: () => set({ toastMessage: null }),
}));

export function applyTheme(theme: Theme) {
  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else if (theme === "light") {
    root.classList.remove("dark");
  } else {
    // system
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.classList.toggle("dark", prefersDark);
  }
}

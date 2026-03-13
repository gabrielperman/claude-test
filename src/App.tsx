import { useEffect } from "react";
import { useHabitStore } from "./store/habitStore";
import { useUIStore, applyTheme } from "./store/uiStore";
import { useNotifications } from "./hooks/useNotifications";
import { BottomNav } from "./components/layout/BottomNav";
import { Toast } from "./components/ui/Toast";
import { HabitFormModal } from "./components/habit/HabitForm";
import { TodayPage } from "./pages/TodayPage";
import { HabitsPage } from "./pages/HabitsPage";
import { StatisticsPage } from "./pages/StatisticsPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  const { activePage, theme } = useUIStore();
  const { loadAll } = useHabitStore();
  useNotifications();

  useEffect(() => {
    loadAll();
    applyTheme(theme);
  }, [loadAll, theme]);

  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
      <div className="flex-1 overflow-hidden flex flex-col">
        {activePage === "today" && <TodayPage />}
        {activePage === "habits" && <HabitsPage />}
        {activePage === "stats" && <StatisticsPage />}
        {activePage === "settings" && <SettingsPage />}
      </div>

      <BottomNav />
      <HabitFormModal />
      <Toast />
    </div>
  );
}

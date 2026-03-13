import { Bell, Moon, Sun, Monitor, Tag, Download } from "lucide-react";
import { toast } from "sonner";
import { useUIStore, type Theme, applyTheme } from "../store/uiStore";
import { useHabitStore } from "../store/habitStore";
import { TopBar } from "../components/layout/TopBar";
import { PageContainer } from "../components/layout/PageContainer";
import { Modal } from "../components/ui/Modal";
import { CategoryManager } from "../components/category/CategoryManager";
import { Button } from "../components/ui/Button";
import { clsx } from "clsx";

const THEMES: { value: Theme; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

export function SettingsPage() {
  const { theme, setTheme, activeModal, openModal, closeModal } = useUIStore();
  const { habits } = useHabitStore();

  const handleRequestNotifications = async () => {
    try {
      const { requestPermission } = await import("@tauri-apps/plugin-notification");
      const result = await requestPermission();
      toast[result === "granted" ? "success" : "error"](result === "granted" ? "Notifications enabled!" : "Permission denied");
    } catch {
      toast.error("Notifications not available");
    }
  };

  const handleExport = () => {
    const json = JSON.stringify({ habits, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `habit-tracker-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Data exported");
  };

  return (
    <>
      <TopBar title="Settings" />
      <PageContainer>
        <div className="px-5 py-4 space-y-5">
          {/* Theme */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Appearance
              </h3>
            </div>
            <div className="flex p-3 gap-2">
              {THEMES.map(({ value, label, Icon }) => (
                <button
                  key={value}
                  onClick={() => {
                    setTheme(value);
                    applyTheme(value);
                  }}
                  className={clsx(
                    "flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl text-xs font-medium transition-colors",
                    theme === value
                      ? "bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400"
                      : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
                  )}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Notifications
              </h3>
            </div>
            <div className="p-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={handleRequestNotifications}
                className="gap-2"
              >
                <Bell size={16} />
                Request Notification Permission
              </Button>
              <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">
                Enable to receive habit reminders
              </p>
            </div>
          </section>

          {/* Categories */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Organisation
              </h3>
            </div>
            <div className="p-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => openModal("category-manager")}
                className="gap-2"
              >
                <Tag size={16} />
                Manage Categories
              </Button>
            </div>
          </section>

          {/* Data */}
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Data
              </h3>
            </div>
            <div className="p-4">
              <Button
                variant="secondary"
                fullWidth
                onClick={handleExport}
                className="gap-2"
              >
                <Download size={16} />
                Export Habits (JSON)
              </Button>
            </div>
          </section>

          {/* About */}
          <p className="text-center text-xs text-gray-400 dark:text-gray-600 py-2">
            HabitTracker v0.1.0
          </p>
        </div>
      </PageContainer>

      <Modal
        open={activeModal === "category-manager"}
        onClose={closeModal}
        title="Categories"
      >
        <CategoryManager />
      </Modal>
    </>
  );
}

import { CalendarCheck, ListChecks, BarChart2, Settings } from "lucide-react";
import { clsx } from "clsx";
import { useUIStore, type Page } from "../../store/uiStore";

interface NavItem {
  page: Page;
  label: string;
  Icon: typeof CalendarCheck;
}

const NAV_ITEMS: NavItem[] = [
  { page: "today", label: "Today", Icon: CalendarCheck },
  { page: "habits", label: "Habits", Icon: ListChecks },
  { page: "stats", label: "Stats", Icon: BarChart2 },
  { page: "settings", label: "Settings", Icon: Settings },
];

export function BottomNav() {
  const { activePage, setPage } = useUIStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-safe-bottom">
      <div className="flex items-stretch h-16">
        {NAV_ITEMS.map(({ page, label, Icon }) => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={clsx(
              "flex-1 flex flex-col items-center justify-center gap-1 transition-colors min-h-touch",
              activePage === page
                ? "text-brand-600 dark:text-brand-400"
                : "text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
            )}
          >
            <Icon
              size={22}
              strokeWidth={activePage === page ? 2.5 : 2}
            />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

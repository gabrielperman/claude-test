import { Archive, Edit2, Trash2, Flame } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import type { Habit } from "../../types/habit";
import { useHabitStore } from "../../store/habitStore";
import { useUIStore } from "../../store/uiStore";
import { useStatsStore } from "../../store/statsStore";
import { HabitIconDisplay } from "./HabitIcon";
import { CategoryBadge } from "../category/CategoryBadge";

interface HabitCardProps {
  habit: Habit;
}

export function HabitCard({ habit }: HabitCardProps) {
  const { categories } = useHabitStore();
  const { openModal } = useUIStore();
  const { streaks } = useStatsStore();
  const { archiveHabit, deleteHabit } = useHabitStore();

  const category = categories.find((c) => c.id === habit.categoryId);
  const streak = streaks[habit.id];

  const handleArchive = async () => {
    try {
      await archiveHabit(habit.id);
      toast.success("Habit archived");
    } catch {
      toast.error("Failed to archive habit");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteHabit(habit.id);
      toast.success("Habit deleted");
    } catch {
      toast.error("Failed to delete habit");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex items-center gap-3 shadow-sm border border-gray-100 dark:border-gray-700">
      <HabitIconDisplay icon={habit.icon} color={habit.color} size="md" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900 dark:text-white truncate">
            {habit.name}
          </span>
          {streak && streak.currentStreak > 1 && (
            <span className="flex items-center gap-0.5 text-orange-500 text-xs font-bold shrink-0">
              <Flame size={13} />
              {streak.currentStreak}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
          {category && <CategoryBadge category={category} />}
          <span className="text-xs text-gray-400 dark:text-gray-500 capitalize">
            {habit.frequencyType === "daily"
              ? "Every day"
              : `${habit.frequencyDays?.length ?? 0}×/week`}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={() => openModal("edit-habit", habit.id)}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 transition-colors min-h-touch min-w-touch flex items-center justify-center"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={handleArchive}
          className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 transition-colors min-h-touch min-w-touch flex items-center justify-center"
        >
          <Archive size={16} />
        </button>
        <button
          onClick={handleDelete}
          className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors min-h-touch min-w-touch flex items-center justify-center"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}

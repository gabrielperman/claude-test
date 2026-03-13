import { clsx } from "clsx";
import { Flame } from "lucide-react";
import type { Habit } from "../../types/habit";
import { useTrackingStore } from "../../store/trackingStore";
import { useStatsStore } from "../../store/statsStore";
import { HabitIconDisplay } from "../habit/HabitIcon";
import { CheckButton } from "./CheckButton";

interface TodayListItemProps {
  habit: Habit;
}

function TodayListItem({ habit }: TodayListItemProps) {
  const { completions, toggleCompletion } = useTrackingStore();
  const { streaks } = useStatsStore();
  const isCompleted = !!completions[habit.id];
  const streak = streaks[habit.id];

  return (
    <div
      className={clsx(
        "bg-white dark:bg-gray-800 rounded-2xl flex items-center gap-3 pr-2 pl-4 py-3",
        "border shadow-sm transition-all duration-200",
        isCompleted
          ? "border-gray-100 dark:border-gray-700 opacity-60"
          : "border-gray-100 dark:border-gray-700"
      )}
    >
      <HabitIconDisplay icon={habit.icon} color={habit.color} size="sm" />

      <div className="flex-1 min-w-0">
        <p
          className={clsx(
            "font-semibold text-sm text-gray-900 dark:text-white truncate",
            isCompleted && "line-through text-gray-400 dark:text-gray-500"
          )}
        >
          {habit.name}
        </p>
        {streak && streak.currentStreak > 0 && (
          <p className="text-xs text-orange-500 flex items-center gap-0.5 mt-0.5">
            <Flame size={11} />
            <span className="font-semibold">{streak.currentStreak}</span>
            <span className="text-gray-400 dark:text-gray-500">day streak</span>
          </p>
        )}
      </div>

      <CheckButton
        checked={isCompleted}
        color={habit.color}
        onToggle={() => toggleCompletion(habit.id)}
      />
    </div>
  );
}

interface TodayListProps {
  habits: Habit[];
}

export function TodayList({ habits }: TodayListProps) {
  const { completions } = useTrackingStore();

  const pending = habits.filter((h) => !completions[h.id]);
  const completed = habits.filter((h) => !!completions[h.id]);

  return (
    <div className="space-y-2">
      {pending.map((h) => (
        <TodayListItem key={h.id} habit={h} />
      ))}
      {completed.length > 0 && pending.length > 0 && (
        <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 pt-2 px-1">
          COMPLETED
        </p>
      )}
      {completed.map((h) => (
        <TodayListItem key={h.id} habit={h} />
      ))}
    </div>
  );
}

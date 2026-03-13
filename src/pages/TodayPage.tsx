import { useEffect } from "react";
import { format } from "date-fns";
import { Plus } from "lucide-react";
import { useHabitStore } from "../store/habitStore";
import { useTrackingStore } from "../store/trackingStore";
import { useStatsStore } from "../store/statsStore";
import { useUIStore } from "../store/uiStore";
import { isHabitDueToday } from "../utils/dateHelpers";
import { TopBar } from "../components/layout/TopBar";
import { PageContainer } from "../components/layout/PageContainer";
import { TodayList } from "../components/tracking/TodayList";
import { ProgressRing } from "../components/tracking/ProgressRing";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";

export function TodayPage() {
  const { habits, isLoaded } = useHabitStore();
  const { completions, loadToday } = useTrackingStore();
  const { loadStreaksForHabit } = useStatsStore();
  const { openModal } = useUIStore();

  const dueToday = habits.filter(isHabitDueToday);
  const completedToday = dueToday.filter((h) => !!completions[h.id]);
  const dateLabel = format(new Date(), "EEEE, MMM d");

  useEffect(() => {
    loadToday();
  }, [loadToday]);

  useEffect(() => {
    for (const habit of habits) {
      loadStreaksForHabit(habit.id);
    }
  }, [habits, loadStreaksForHabit]);

  const allDone = dueToday.length > 0 && completedToday.length === dueToday.length;

  return (
    <>
      <TopBar
        title="Today"
        subtitle={dateLabel}
        action={
          <Button
            size="sm"
            variant="ghost"
            onClick={() => openModal("add-habit")}
            className="!px-2"
          >
            <Plus size={20} />
          </Button>
        }
      />
      <PageContainer>
        {dueToday.length === 0 && isLoaded ? (
          <EmptyState
            icon="🌱"
            title="No habits yet"
            description="Add your first habit to start building your streaks."
            action={{ label: "Add Habit", onClick: () => openModal("add-habit") }}
          />
        ) : (
          <div className="px-5 py-4 space-y-4">
            {/* Progress header */}
            <div className="flex items-center gap-5 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
              <ProgressRing
                completed={completedToday.length}
                total={dueToday.length}
                size={72}
              />
              <div>
                {allDone ? (
                  <>
                    <p className="text-lg font-bold text-gray-900 dark:text-white">All done! 🎉</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Great job today.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {completedToday.length}
                      <span className="text-gray-400 dark:text-gray-500 text-lg font-medium">
                        {" "}/ {dueToday.length}
                      </span>
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      habits completed
                    </p>
                  </>
                )}
              </div>
            </div>

            <TodayList habits={dueToday} />
          </div>
        )}
      </PageContainer>
    </>
  );
}

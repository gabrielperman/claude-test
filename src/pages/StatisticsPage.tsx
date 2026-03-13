import { useEffect, useState } from "react";
import { format, subDays } from "date-fns";
import { useHabitStore } from "../store/habitStore";
import { useStatsStore } from "../store/statsStore";
import { useTrackingStore } from "../store/trackingStore";
import { getCompletionsForHabitInRange } from "../db/queries/completions";
import { getCompletionCountForHabitInRange } from "../db/queries/stats";
import { TopBar } from "../components/layout/TopBar";
import { PageContainer } from "../components/layout/PageContainer";
import { StreakCard } from "../components/stats/StreakCard";
import { HeatmapCalendar } from "../components/stats/HeatmapCalendar";
import { CompletionChart } from "../components/stats/CompletionChart";
import { StatsSummary } from "../components/stats/StatsSummary";
import { EmptyState } from "../components/ui/EmptyState";
import type { DailyCompletion } from "../types/stats";

export function StatisticsPage() {
  const { habits } = useHabitStore();
  const { streaks, heatmapData, loadStreaksForHabit, loadHeatmap } = useStatsStore();
  const { completions } = useTrackingStore();

  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);
  const [chartData, setChartData] = useState<DailyCompletion[]>([]);
  const [rate7, setRate7] = useState(0);
  const [rate30, setRate30] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const selectedHabit =
    habits.find((h) => h.id === selectedHabitId) ?? habits[0] ?? null;

  useEffect(() => {
    if (habits.length > 0 && !selectedHabitId) {
      setSelectedHabitId(habits[0].id);
    }
  }, [habits, selectedHabitId]);

  useEffect(() => {
    loadHeatmap();
  }, [loadHeatmap, completions]);

  useEffect(() => {
    if (!selectedHabit) return;
    const id = selectedHabit.id;

    loadStreaksForHabit(id);

    const today = format(new Date(), "yyyy-MM-dd");
    const start14 = format(subDays(new Date(), 13), "yyyy-MM-dd");
    const start7 = format(subDays(new Date(), 6), "yyyy-MM-dd");
    const start30 = format(subDays(new Date(), 29), "yyyy-MM-dd");
    const startAll = "2020-01-01";

    // Chart data
    getCompletionsForHabitInRange(id, start14, today).then((comps) => {
      const map: Record<string, number> = {};
      for (const c of comps) {
        map[c.date] = (map[c.date] ?? 0) + 1;
      }
      const data: DailyCompletion[] = Object.entries(map).map(([date, completed]) => ({
        date,
        completed,
        total: 1,
      }));
      setChartData(data);
    });

    // Rates
    Promise.all([
      getCompletionCountForHabitInRange(id, start7, today),
      getCompletionCountForHabitInRange(id, start30, today),
      getCompletionCountForHabitInRange(id, startAll, today),
    ]).then(([c7, c30, cAll]) => {
      setRate7(c7 / 7);
      setRate30(c30 / 30);
      setTotalCount(cAll);
    });
  }, [selectedHabit, loadStreaksForHabit, completions]);

  const streak = selectedHabit ? streaks[selectedHabit.id] : null;

  return (
    <>
      <TopBar title="Statistics" />
      <PageContainer>
        {habits.length === 0 ? (
          <EmptyState
            icon="📊"
            title="No habits tracked yet"
            description="Add habits and start completing them to see your stats."
          />
        ) : (
          <div className="px-5 py-4 space-y-5">
            {/* Habit selector */}
            {habits.length > 1 && (
              <div className="overflow-x-auto -mx-5 px-5">
                <div className="flex gap-2 min-w-max">
                  {habits.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => setSelectedHabitId(h.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                        selectedHabitId === h.id
                          ? "bg-brand-500 text-white"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                      }`}
                    >
                      <span>{h.icon}</span>
                      <span>{h.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedHabit && (
              <>
                {/* Habit header */}
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{selectedHabit.icon}</span>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    {selectedHabit.name}
                  </h2>
                </div>

                {/* Streaks */}
                {streak && <StreakCard streak={streak} />}

                {/* Summary */}
                {streak && (
                  <StatsSummary
                    totalCompletions={totalCount}
                    currentStreak={streak.currentStreak}
                    completionRate7={rate7}
                    completionRate30={rate30}
                  />
                )}

                {/* 14-day chart */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Last 14 Days
                  </p>
                  <CompletionChart data={chartData} days={14} />
                </div>

                {/* Heatmap */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Activity — Past Year
                  </p>
                  <HeatmapCalendar data={heatmapData} />
                </div>
              </>
            )}
          </div>
        )}
      </PageContainer>
    </>
  );
}

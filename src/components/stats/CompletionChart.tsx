import { format, subDays } from "date-fns";
import type { DailyCompletion } from "../../types/stats";

interface CompletionChartProps {
  data: DailyCompletion[];
  days?: number;
}

export function CompletionChart({ data, days = 14 }: CompletionChartProps) {
  // Build last N days
  const entries: { date: string; label: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = format(subDays(new Date(), i), "yyyy-MM-dd");
    const found = data.find((d) => d.date === date);
    entries.push({
      date,
      label: format(subDays(new Date(), i), "d"),
      count: found?.completed ?? 0,
    });
  }

  const max = Math.max(...entries.map((e) => e.count), 1);

  return (
    <div className="flex items-end gap-1.5 h-20">
      {entries.map((entry) => {
        const height = Math.max((entry.count / max) * 100, entry.count > 0 ? 8 : 0);
        return (
          <div key={entry.date} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-md bg-brand-500 dark:bg-brand-400 transition-all duration-300"
              style={{ height: `${height}%` }}
            />
            <span className="text-[9px] text-gray-400 dark:text-gray-600">{entry.label}</span>
          </div>
        );
      })}
    </div>
  );
}

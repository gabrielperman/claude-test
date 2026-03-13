import { format, parseISO, startOfWeek, eachWeekOfInterval, eachDayOfInterval, endOfWeek } from "date-fns";
import { clsx } from "clsx";
import type { HeatmapEntry } from "../../types/stats";

const MONTH_LABELS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAY_LABELS = ["S","M","T","W","T","F","S"];

interface HeatmapCalendarProps {
  data: HeatmapEntry[];
}

function getIntensity(ratio: number): string {
  if (ratio === 0) return "bg-gray-100 dark:bg-gray-800";
  if (ratio < 0.25) return "bg-brand-200 dark:bg-brand-900";
  if (ratio < 0.5) return "bg-brand-300 dark:bg-brand-700";
  if (ratio < 0.75) return "bg-brand-400 dark:bg-brand-500";
  return "bg-brand-500 dark:bg-brand-400";
}

export function HeatmapCalendar({ data }: HeatmapCalendarProps) {
  if (data.length === 0) return null;

  const dataMap = new Map<string, HeatmapEntry>();
  for (const entry of data) {
    dataMap.set(entry.date, entry);
  }

  const startDate = parseISO(data[0].date);
  const endDate = parseISO(data[data.length - 1].date);

  const weeks = eachWeekOfInterval({ start: startDate, end: endDate });

  // Build columns (each week is a column)
  const columns = weeks.map((weekStart) => {
    const days = eachDayOfInterval({
      start: weekStart,
      end: endOfWeek(weekStart),
    });
    return days.map((day) => {
      const dateStr = format(day, "yyyy-MM-dd");
      return dataMap.get(dateStr) ?? { date: dateStr, count: 0, total: 0, ratio: -1 };
    });
  });

  return (
    <div className="overflow-x-auto -mx-5 px-5">
      <div className="min-w-max">
        {/* Day labels */}
        <div className="flex gap-[3px] mb-1">
          <div className="w-4" />
          {DAY_LABELS.map((d, i) => (
            <div key={i} className="w-[14px] text-[9px] text-gray-400 dark:text-gray-600 text-center">
              {i % 2 === 0 ? d : ""}
            </div>
          ))}
        </div>

        <div className="flex gap-[3px]">
          {columns.map((week, wi) => {
            const firstDay = week.find((d) => d.ratio >= 0);
            const showMonth =
              wi === 0 ||
              (firstDay &&
                format(parseISO(firstDay.date), "d") === "1");

            return (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((entry, di) => (
                  <div
                    key={di}
                    title={entry.ratio >= 0 ? `${entry.date}: ${entry.count} completed` : ""}
                    className={clsx(
                      "w-[14px] h-[14px] rounded-[2px]",
                      entry.ratio < 0
                        ? "bg-transparent"
                        : getIntensity(entry.ratio)
                    )}
                  />
                ))}
              </div>
            );
          })}
        </div>

        {/* Month labels (approximate) */}
        <div className="flex gap-[3px] mt-1">
          {columns.map((week, wi) => {
            const day = week[1];
            const show =
              day &&
              day.ratio >= 0 &&
              (wi === 0 || format(parseISO(day.date), "d") === "1" || format(parseISO(day.date), "d") === "2");
            const monthLabel = show
              ? MONTH_LABELS[parseInt(format(parseISO(day.date), "M")) - 1]
              : "";
            return (
              <div key={wi} className="w-[14px] text-[9px] text-gray-400 dark:text-gray-600">
                {monthLabel}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

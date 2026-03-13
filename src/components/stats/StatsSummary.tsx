interface StatsSummaryProps {
  totalCompletions: number;
  currentStreak: number;
  completionRate7: number;
  completionRate30: number;
}

export function StatsSummary({
  totalCompletions,
  currentStreak,
  completionRate7,
  completionRate30,
}: StatsSummaryProps) {
  const stats = [
    { label: "Total Done", value: totalCompletions.toString() },
    { label: "Current Streak", value: `${currentStreak}d` },
    { label: "Last 7 Days", value: `${Math.round(completionRate7 * 100)}%` },
    { label: "Last 30 Days", value: `${Math.round(completionRate30 * 100)}%` },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map(({ label, value }) => (
        <div
          key={label}
          className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 text-center"
        >
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">{label}</p>
        </div>
      ))}
    </div>
  );
}

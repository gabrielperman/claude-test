import { Flame, Trophy } from "lucide-react";
import type { StreakData } from "../../types/stats";

interface StreakCardProps {
  streak: StreakData;
}

export function StreakCard({ streak }: StreakCardProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-orange-50 dark:bg-orange-900/20 rounded-2xl p-4 flex flex-col items-center gap-1">
        <Flame size={24} className="text-orange-500" />
        <span className="text-3xl font-bold text-orange-500">{streak.currentStreak}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Current Streak</span>
      </div>
      <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-4 flex flex-col items-center gap-1">
        <Trophy size={24} className="text-yellow-500" />
        <span className="text-3xl font-bold text-yellow-500">{streak.bestStreak}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Best Streak</span>
      </div>
    </div>
  );
}

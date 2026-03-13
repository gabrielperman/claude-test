import { differenceInCalendarDays, parseISO } from "date-fns";
import type { StreakData } from "../types/stats";

/**
 * Given a sorted array of ISO date strings, compute current and best streaks.
 */
export function calculateStreaks(habitId: string, dates: string[]): StreakData {
  if (dates.length === 0) {
    return { habitId, currentStreak: 0, bestStreak: 0 };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let bestStreak = 1;
  let currentRun = 1;

  // Compute best streak from all dates
  for (let i = 1; i < dates.length; i++) {
    const prev = parseISO(dates[i - 1]);
    const curr = parseISO(dates[i]);
    const diff = differenceInCalendarDays(curr, prev);
    if (diff === 1) {
      currentRun++;
      bestStreak = Math.max(bestStreak, currentRun);
    } else {
      currentRun = 1;
    }
  }

  // Compute current streak (must end on today or yesterday)
  const lastDate = parseISO(dates[dates.length - 1]);
  const daysSinceLast = differenceInCalendarDays(today, lastDate);

  let currentStreak = 0;
  if (daysSinceLast <= 1) {
    // Streak is still active
    currentStreak = 1;
    for (let i = dates.length - 2; i >= 0; i--) {
      const diff = differenceInCalendarDays(
        parseISO(dates[i + 1]),
        parseISO(dates[i])
      );
      if (diff === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  return {
    habitId,
    currentStreak,
    bestStreak,
    lastCompletedDate: dates[dates.length - 1],
  };
}

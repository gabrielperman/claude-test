import { format, getDay } from "date-fns";
import type { Habit } from "../types/habit";

export function todayString(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function isHabitDueOn(habit: Habit, date: Date): boolean {
  if (habit.frequencyType === "daily") return true;
  if (habit.frequencyType === "weekly") {
    const dayOfWeek = getDay(date); // 0=Sun, 6=Sat
    return habit.frequencyDays?.includes(dayOfWeek) ?? false;
  }
  return false;
}

export function isHabitDueToday(habit: Habit): boolean {
  return isHabitDueOn(habit, new Date());
}

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAY_NAMES_FULL = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

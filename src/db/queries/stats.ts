import { getDb } from "../index";

export interface HabitCompletionDateRow {
  date: string;
}

export async function getHabitCompletionDates(habitId: string): Promise<string[]> {
  const db = await getDb();
  const rows = await db.select<HabitCompletionDateRow[]>(
    "SELECT date FROM completions WHERE habit_id = ? ORDER BY date ASC",
    [habitId]
  );
  return rows.map((r) => r.date);
}

export async function getCompletionCountForHabitInRange(
  habitId: string,
  startDate: string,
  endDate: string
): Promise<number> {
  const db = await getDb();
  const rows = await db.select<{ count: number }[]>(
    "SELECT COUNT(*) as count FROM completions WHERE habit_id = ? AND date >= ? AND date <= ?",
    [habitId, startDate, endDate]
  );
  return rows[0]?.count ?? 0;
}

export async function getAllHabitsCompletionDates(
  startDate: string,
  endDate: string
): Promise<{ habit_id: string; date: string }[]> {
  const db = await getDb();
  return db.select<{ habit_id: string; date: string }[]>(
    "SELECT habit_id, date FROM completions WHERE date >= ? AND date <= ? ORDER BY date ASC",
    [startDate, endDate]
  );
}

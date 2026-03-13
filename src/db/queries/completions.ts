import { getDb } from "../index";
import type { HabitCompletion, CompletionRow } from "../../types/habit";

function rowToCompletion(row: CompletionRow): HabitCompletion {
  return {
    id: row.id,
    habitId: row.habit_id,
    date: row.date,
    completedAt: row.completed_at,
    note: row.note ?? undefined,
  };
}

export async function getCompletionsForDate(date: string): Promise<HabitCompletion[]> {
  const db = await getDb();
  const rows = await db.select<CompletionRow[]>(
    "SELECT * FROM completions WHERE date = ? ORDER BY completed_at ASC",
    [date]
  );
  return rows.map(rowToCompletion);
}

export async function getCompletionsForHabit(habitId: string): Promise<HabitCompletion[]> {
  const db = await getDb();
  const rows = await db.select<CompletionRow[]>(
    "SELECT * FROM completions WHERE habit_id = ? ORDER BY date ASC",
    [habitId]
  );
  return rows.map(rowToCompletion);
}

export async function getCompletionsInRange(
  startDate: string,
  endDate: string
): Promise<HabitCompletion[]> {
  const db = await getDb();
  const rows = await db.select<CompletionRow[]>(
    "SELECT * FROM completions WHERE date >= ? AND date <= ? ORDER BY date ASC",
    [startDate, endDate]
  );
  return rows.map(rowToCompletion);
}

export async function getCompletionsForHabitInRange(
  habitId: string,
  startDate: string,
  endDate: string
): Promise<HabitCompletion[]> {
  const db = await getDb();
  const rows = await db.select<CompletionRow[]>(
    "SELECT * FROM completions WHERE habit_id = ? AND date >= ? AND date <= ? ORDER BY date ASC",
    [habitId, startDate, endDate]
  );
  return rows.map(rowToCompletion);
}

export async function insertCompletion(completion: HabitCompletion): Promise<void> {
  const db = await getDb();
  await db.execute(
    "INSERT OR IGNORE INTO completions (id, habit_id, date, completed_at, note) VALUES (?, ?, ?, ?, ?)",
    [
      completion.id,
      completion.habitId,
      completion.date,
      completion.completedAt,
      completion.note ?? null,
    ]
  );
}

export async function deleteCompletion(habitId: string, date: string): Promise<void> {
  const db = await getDb();
  await db.execute(
    "DELETE FROM completions WHERE habit_id = ? AND date = ?",
    [habitId, date]
  );
}

export async function getCompletionCountByDate(
  startDate: string,
  endDate: string
): Promise<{ date: string; count: number }[]> {
  const db = await getDb();
  return db.select<{ date: string; count: number }[]>(
    "SELECT date, COUNT(*) as count FROM completions WHERE date >= ? AND date <= ? GROUP BY date",
    [startDate, endDate]
  );
}

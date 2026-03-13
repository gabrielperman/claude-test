import { getDb } from "../index";
import type { Habit, HabitRow, Category, CategoryRow } from "../../types/habit";

function rowToHabit(row: HabitRow): Habit {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? undefined,
    icon: row.icon,
    color: row.color,
    categoryId: row.category_id ?? undefined,
    frequencyType: row.frequency_type,
    frequencyDays: row.frequency_days ? JSON.parse(row.frequency_days) : undefined,
    reminderEnabled: row.reminder_enabled === 1,
    reminderTime: row.reminder_time ?? undefined,
    createdAt: row.created_at,
    archivedAt: row.archived_at ?? undefined,
    sortOrder: row.sort_order,
  };
}

function rowToCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    color: row.color,
    createdAt: row.created_at,
    sortOrder: row.sort_order,
  };
}

export async function getAllHabits(): Promise<Habit[]> {
  const db = await getDb();
  const rows = await db.select<HabitRow[]>(
    "SELECT * FROM habits WHERE archived_at IS NULL ORDER BY sort_order ASC, created_at ASC"
  );
  return rows.map(rowToHabit);
}

export async function getArchivedHabits(): Promise<Habit[]> {
  const db = await getDb();
  const rows = await db.select<HabitRow[]>(
    "SELECT * FROM habits WHERE archived_at IS NOT NULL ORDER BY archived_at DESC"
  );
  return rows.map(rowToHabit);
}

export async function insertHabit(habit: Habit): Promise<void> {
  const db = await getDb();
  await db.execute(
    `INSERT INTO habits (id, name, description, icon, color, category_id, frequency_type,
      frequency_days, reminder_enabled, reminder_time, created_at, archived_at, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      habit.id,
      habit.name,
      habit.description ?? null,
      habit.icon,
      habit.color,
      habit.categoryId ?? null,
      habit.frequencyType,
      habit.frequencyDays ? JSON.stringify(habit.frequencyDays) : null,
      habit.reminderEnabled ? 1 : 0,
      habit.reminderTime ?? null,
      habit.createdAt,
      habit.archivedAt ?? null,
      habit.sortOrder,
    ]
  );
}

export async function updateHabit(id: string, patch: Partial<Habit>): Promise<void> {
  const db = await getDb();
  const fields: string[] = [];
  const values: unknown[] = [];

  if (patch.name !== undefined) { fields.push("name = ?"); values.push(patch.name); }
  if (patch.description !== undefined) { fields.push("description = ?"); values.push(patch.description); }
  if (patch.icon !== undefined) { fields.push("icon = ?"); values.push(patch.icon); }
  if (patch.color !== undefined) { fields.push("color = ?"); values.push(patch.color); }
  if (patch.categoryId !== undefined) { fields.push("category_id = ?"); values.push(patch.categoryId); }
  if (patch.frequencyType !== undefined) { fields.push("frequency_type = ?"); values.push(patch.frequencyType); }
  if (patch.frequencyDays !== undefined) { fields.push("frequency_days = ?"); values.push(JSON.stringify(patch.frequencyDays)); }
  if (patch.reminderEnabled !== undefined) { fields.push("reminder_enabled = ?"); values.push(patch.reminderEnabled ? 1 : 0); }
  if (patch.reminderTime !== undefined) { fields.push("reminder_time = ?"); values.push(patch.reminderTime); }
  if (patch.archivedAt !== undefined) { fields.push("archived_at = ?"); values.push(patch.archivedAt); }
  if (patch.sortOrder !== undefined) { fields.push("sort_order = ?"); values.push(patch.sortOrder); }

  if (fields.length === 0) return;
  values.push(id);
  await db.execute(`UPDATE habits SET ${fields.join(", ")} WHERE id = ?`, values);
}

export async function deleteHabit(id: string): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM habits WHERE id = ?", [id]);
}

// Categories

export async function getAllCategories(): Promise<Category[]> {
  const db = await getDb();
  const rows = await db.select<CategoryRow[]>(
    "SELECT * FROM categories ORDER BY sort_order ASC, created_at ASC"
  );
  return rows.map(rowToCategory);
}

export async function insertCategory(category: Category): Promise<void> {
  const db = await getDb();
  await db.execute(
    "INSERT INTO categories (id, name, color, created_at, sort_order) VALUES (?, ?, ?, ?, ?)",
    [category.id, category.name, category.color, category.createdAt, category.sortOrder]
  );
}

export async function updateCategory(id: string, patch: Partial<Category>): Promise<void> {
  const db = await getDb();
  const fields: string[] = [];
  const values: unknown[] = [];

  if (patch.name !== undefined) { fields.push("name = ?"); values.push(patch.name); }
  if (patch.color !== undefined) { fields.push("color = ?"); values.push(patch.color); }
  if (patch.sortOrder !== undefined) { fields.push("sort_order = ?"); values.push(patch.sortOrder); }

  if (fields.length === 0) return;
  values.push(id);
  await db.execute(`UPDATE categories SET ${fields.join(", ")} WHERE id = ?`, values);
}

export async function deleteCategory(id: string): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM categories WHERE id = ?", [id]);
}

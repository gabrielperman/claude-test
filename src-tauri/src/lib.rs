use tauri_plugin_sql::{Builder as SqlBuilder, Migration, MigrationKind};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let migrations = vec![
        Migration {
            version: 1,
            description: "create_initial_tables",
            sql: "
                CREATE TABLE IF NOT EXISTS categories (
                    id          TEXT PRIMARY KEY,
                    name        TEXT NOT NULL,
                    color       TEXT NOT NULL DEFAULT '#6366f1',
                    created_at  INTEGER NOT NULL,
                    sort_order  INTEGER NOT NULL DEFAULT 0
                );

                CREATE TABLE IF NOT EXISTS habits (
                    id               TEXT PRIMARY KEY,
                    name             TEXT NOT NULL,
                    description      TEXT,
                    icon             TEXT NOT NULL DEFAULT '✅',
                    color            TEXT NOT NULL DEFAULT '#6366f1',
                    category_id      TEXT REFERENCES categories(id) ON DELETE SET NULL,
                    frequency_type   TEXT NOT NULL CHECK(frequency_type IN ('daily', 'weekly')),
                    frequency_days   TEXT,
                    reminder_enabled INTEGER NOT NULL DEFAULT 0,
                    reminder_time    TEXT,
                    created_at       INTEGER NOT NULL,
                    archived_at      INTEGER,
                    sort_order       INTEGER NOT NULL DEFAULT 0
                );

                CREATE TABLE IF NOT EXISTS completions (
                    id           TEXT PRIMARY KEY,
                    habit_id     TEXT NOT NULL REFERENCES habits(id) ON DELETE CASCADE,
                    date         TEXT NOT NULL,
                    completed_at INTEGER NOT NULL,
                    note         TEXT,
                    UNIQUE(habit_id, date)
                );
            ",
            kind: MigrationKind::Up,
        },
        Migration {
            version: 2,
            description: "add_indexes",
            sql: "
                CREATE INDEX IF NOT EXISTS idx_completions_habit_date
                    ON completions(habit_id, date);
                CREATE INDEX IF NOT EXISTS idx_completions_date
                    ON completions(date);
                CREATE INDEX IF NOT EXISTS idx_habits_category
                    ON habits(category_id);
            ",
            kind: MigrationKind::Up,
        },
    ];

    tauri::Builder::default()
        .plugin(
            SqlBuilder::default()
                .add_migrations("sqlite:habits.db", migrations)
                .build(),
        )
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_os::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

export const HABIT_COLORS = [
  "#6366f1", // Indigo (brand)
  "#8b5cf6", // Violet
  "#ec4899", // Pink
  "#ef4444", // Red
  "#f97316", // Orange
  "#f59e0b", // Amber
  "#84cc16", // Lime
  "#22c55e", // Green
  "#14b8a6", // Teal
  "#06b6d4", // Cyan
  "#3b82f6", // Blue
  "#a855f7", // Purple
  "#78716c", // Stone
  "#6b7280", // Gray
];

export const HABIT_ICONS = [
  "💪", "🏃", "🧘", "💤", "💧", "🥗", "📚", "✍️",
  "🎵", "🎨", "🧹", "🛁", "💊", "🌿", "☀️", "🌙",
  "🏋️", "🚴", "🤸", "🧗", "⚽", "🎯", "🧠", "❤️",
  "✅", "⭐", "🔥", "💡", "🌱", "🎓", "💼", "🏠",
];

export function getContrastColor(hex: string): "white" | "black" {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "black" : "white";
}

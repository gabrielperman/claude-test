import { clsx } from "clsx";
import { HABIT_ICONS } from "../../utils/colorPalette";

interface HabitIconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export function HabitIconPicker({ value, onChange }: HabitIconPickerProps) {
  return (
    <div className="grid grid-cols-8 gap-1.5">
      {HABIT_ICONS.map((icon) => (
        <button
          key={icon}
          type="button"
          onClick={() => onChange(icon)}
          className={clsx(
            "w-10 h-10 rounded-xl text-xl flex items-center justify-center transition-colors",
            value === icon
              ? "bg-brand-100 dark:bg-brand-900 ring-2 ring-brand-500"
              : "hover:bg-gray-100 dark:hover:bg-gray-800"
          )}
        >
          {icon}
        </button>
      ))}
    </div>
  );
}

interface HabitIconDisplayProps {
  icon: string;
  color: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-9 h-9 text-lg",
  md: "w-11 h-11 text-xl",
  lg: "w-14 h-14 text-2xl",
};

export function HabitIconDisplay({ icon, color, size = "md" }: HabitIconDisplayProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl flex items-center justify-center shrink-0 select-none",
        sizeClasses[size]
      )}
      style={{ backgroundColor: `${color}22` }}
    >
      <span>{icon}</span>
    </div>
  );
}

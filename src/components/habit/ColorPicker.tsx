import { clsx } from "clsx";
import { Check } from "lucide-react";
import { HABIT_COLORS } from "../../utils/colorPalette";

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {HABIT_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={clsx(
            "w-9 h-9 rounded-full transition-transform active:scale-95 flex items-center justify-center",
            value === color && "ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-gray-900 scale-110"
          )}
          style={{ backgroundColor: color }}
        >
          {value === color && <Check size={16} color="white" strokeWidth={3} />}
        </button>
      ))}
    </div>
  );
}

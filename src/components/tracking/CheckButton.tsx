import { clsx } from "clsx";
import { Check } from "lucide-react";

interface CheckButtonProps {
  checked: boolean;
  color: string;
  onToggle: () => void;
}

export function CheckButton({ checked, color, onToggle }: CheckButtonProps) {
  return (
    <button
      onClick={onToggle}
      className="min-h-touch min-w-touch flex items-center justify-center p-2 transition-transform active:scale-90"
      aria-label={checked ? "Mark incomplete" : "Mark complete"}
    >
      <span
        className={clsx(
          "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all duration-200",
          checked
            ? "border-transparent scale-110"
            : "border-gray-300 dark:border-gray-600 hover:border-gray-400"
        )}
        style={checked ? { backgroundColor: color } : undefined}
      >
        {checked && <Check size={14} color="white" strokeWidth={3} />}
      </span>
    </button>
  );
}

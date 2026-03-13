import { clsx } from "clsx";
import type { FrequencyType } from "../../types/habit";
import { DAY_NAMES } from "../../utils/dateHelpers";

interface FrequencyPickerProps {
  frequencyType: FrequencyType;
  frequencyDays: number[];
  onTypeChange: (type: FrequencyType) => void;
  onDaysChange: (days: number[]) => void;
}

export function FrequencyPicker({
  frequencyType,
  frequencyDays,
  onTypeChange,
  onDaysChange,
}: FrequencyPickerProps) {
  const toggleDay = (day: number) => {
    const next = frequencyDays.includes(day)
      ? frequencyDays.filter((d) => d !== day)
      : [...frequencyDays, day].sort((a, b) => a - b);
    onDaysChange(next);
  };

  return (
    <div className="space-y-3">
      {/* Type toggle */}
      <div className="flex rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
        {(["daily", "weekly"] as FrequencyType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => onTypeChange(type)}
            className={clsx(
              "flex-1 py-2.5 text-sm font-medium transition-colors capitalize",
              frequencyType === type
                ? "bg-brand-500 text-white"
                : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700"
            )}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Day picker (only for weekly) */}
      {frequencyType === "weekly" && (
        <div className="flex gap-1.5 justify-between">
          {DAY_NAMES.map((name, i) => (
            <button
              key={i}
              type="button"
              onClick={() => toggleDay(i)}
              className={clsx(
                "flex-1 py-2 rounded-lg text-xs font-semibold transition-colors",
                frequencyDays.includes(i)
                  ? "bg-brand-500 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              )}
            >
              {name[0]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

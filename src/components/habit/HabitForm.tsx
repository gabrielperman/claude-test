import { useState } from "react";
import { clsx } from "clsx";
import { Clock } from "lucide-react";
import type { Habit, FrequencyType } from "../../types/habit";
import { useHabitStore } from "../../store/habitStore";
import { useUIStore } from "../../store/uiStore";
import { Modal } from "../ui/Modal";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { ColorPicker } from "./ColorPicker";
import { HabitIconPicker } from "./HabitIcon";
import { FrequencyPicker } from "./FrequencyPicker";

const DEFAULT_HABIT: Omit<Habit, "id" | "createdAt" | "sortOrder"> = {
  name: "",
  icon: "✅",
  color: "#6366f1",
  frequencyType: "daily",
  frequencyDays: [],
  reminderEnabled: false,
};

export function HabitFormModal() {
  const { activeModal, editingHabitId, closeModal, showToast } = useUIStore();
  const { habits, addHabit, updateHabit } = useHabitStore();

  const isEditing = activeModal === "edit-habit";
  const open = activeModal === "add-habit" || isEditing;
  const existingHabit = isEditing ? habits.find((h) => h.id === editingHabitId) : undefined;

  const [form, setForm] = useState(() => ({
    ...DEFAULT_HABIT,
    ...(existingHabit ?? {}),
  }));
  const [nameError, setNameError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!form.name.trim()) {
      setNameError("Name is required");
      return;
    }
    setNameError("");
    setSaving(true);
    try {
      if (isEditing && editingHabitId) {
        await updateHabit(editingHabitId, form);
        showToast("Habit updated");
      } else {
        const habit: Habit = {
          ...form,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
          sortOrder: habits.length,
        };
        await addHabit(habit);
        showToast("Habit created");
      }
      closeModal();
    } catch {
      showToast("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={closeModal}
      title={isEditing ? "Edit Habit" : "New Habit"}
      fullHeight
    >
      <div className="px-5 py-4 space-y-5">
        {/* Name */}
        <Input
          label="Name"
          placeholder="e.g. Morning run"
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          error={nameError}
          autoFocus
        />

        {/* Description */}
        <Input
          label="Description (optional)"
          placeholder="A short note about this habit"
          value={form.description ?? ""}
          onChange={(e) => set("description", e.target.value || undefined)}
        />

        {/* Icon */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Icon</label>
          <HabitIconPicker value={form.icon} onChange={(icon) => set("icon", icon)} />
        </div>

        {/* Color */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Color</label>
          <ColorPicker value={form.color} onChange={(color) => set("color", color)} />
        </div>

        {/* Frequency */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Frequency</label>
          <FrequencyPicker
            frequencyType={form.frequencyType as FrequencyType}
            frequencyDays={form.frequencyDays ?? []}
            onTypeChange={(type) => set("frequencyType", type)}
            onDaysChange={(days) => set("frequencyDays", days)}
          />
        </div>

        {/* Reminder */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <Clock size={16} />
              Reminder
            </label>
            <button
              type="button"
              role="switch"
              aria-checked={form.reminderEnabled}
              onClick={() => set("reminderEnabled", !form.reminderEnabled)}
              className={clsx(
                "w-12 h-6 rounded-full transition-colors relative",
                form.reminderEnabled ? "bg-brand-500" : "bg-gray-300 dark:bg-gray-600"
              )}
            >
              <span
                className={clsx(
                  "absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform",
                  form.reminderEnabled ? "translate-x-7" : "translate-x-1"
                )}
              />
            </button>
          </div>
          {form.reminderEnabled && (
            <input
              type="time"
              value={form.reminderTime ?? "08:00"}
              onChange={(e) => set("reminderTime", e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          )}
        </div>

        {/* Save */}
        <Button fullWidth onClick={handleSave} disabled={saving} size="lg">
          {saving ? "Saving…" : isEditing ? "Save Changes" : "Create Habit"}
        </Button>
      </div>
    </Modal>
  );
}

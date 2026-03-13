import { useState } from "react";
import { Clock } from "lucide-react";
import { toast } from "sonner";
import type { Habit, FrequencyType } from "../../types/habit";
import { useHabitStore } from "../../store/habitStore";
import { useUIStore } from "../../store/uiStore";
import { Modal } from "../ui/Modal";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";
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
  const { activeModal, editingHabitId, closeModal } = useUIStore();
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

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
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
        toast.success("Habit updated");
      } else {
        const habit: Habit = {
          ...form,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
          sortOrder: habits.length,
        };
        await addHabit(habit);
        toast.success("Habit created");
      }
      closeModal();
    } catch {
      toast.error("Something went wrong");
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
        <div className="space-y-1.5">
          <Label htmlFor="habit-name">Name</Label>
          <Input
            id="habit-name"
            placeholder="e.g. Morning run"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
            autoFocus
          />
          {nameError && <p className="text-xs text-destructive">{nameError}</p>}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <Label htmlFor="habit-desc">Description (optional)</Label>
          <Input
            id="habit-desc"
            placeholder="A short note about this habit"
            value={form.description ?? ""}
            onChange={(e) => setField("description", e.target.value || undefined)}
          />
        </div>

        {/* Icon */}
        <div className="space-y-2">
          <Label>Icon</Label>
          <HabitIconPicker value={form.icon} onChange={(icon) => setField("icon", icon)} />
        </div>

        {/* Color */}
        <div className="space-y-2">
          <Label>Color</Label>
          <ColorPicker value={form.color} onChange={(color) => setField("color", color)} />
        </div>

        {/* Frequency */}
        <div className="space-y-2">
          <Label>Frequency</Label>
          <FrequencyPicker
            frequencyType={form.frequencyType as FrequencyType}
            frequencyDays={form.frequencyDays ?? []}
            onTypeChange={(type) => setField("frequencyType", type)}
            onDaysChange={(days) => setField("frequencyDays", days)}
          />
        </div>

        {/* Reminder */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="reminder-switch" className="flex items-center gap-2 cursor-pointer">
              <Clock size={16} />
              Reminder
            </Label>
            <Switch
              id="reminder-switch"
              checked={form.reminderEnabled}
              onCheckedChange={(v) => setField("reminderEnabled", v)}
            />
          </div>
          {form.reminderEnabled && (
            <Input
              type="time"
              value={form.reminderTime ?? "08:00"}
              onChange={(e) => setField("reminderTime", e.target.value)}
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

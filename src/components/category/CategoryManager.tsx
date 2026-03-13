import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useHabitStore } from "../../store/habitStore";
import { useUIStore } from "../../store/uiStore";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { HABIT_COLORS } from "../../utils/colorPalette";
import { clsx } from "clsx";

export function CategoryManager() {
  const { categories, addCategory, deleteCategory } = useHabitStore();
  const { showToast } = useUIStore();
  const [name, setName] = useState("");
  const [color, setColor] = useState(HABIT_COLORS[0]);

  const handleAdd = async () => {
    if (!name.trim()) return;
    try {
      await addCategory({
        id: crypto.randomUUID(),
        name: name.trim(),
        color,
        createdAt: Date.now(),
        sortOrder: categories.length,
      });
      setName("");
      showToast("Category added");
    } catch {
      showToast("Failed to add category");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteCategory(id);
      showToast("Category deleted");
    } catch {
      showToast("Failed to delete category");
    }
  };

  return (
    <div className="px-5 py-4 space-y-4">
      {/* Existing categories */}
      {categories.length > 0 && (
        <div className="space-y-2">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex items-center gap-3 py-2.5 px-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
            >
              <span
                className="w-4 h-4 rounded-full shrink-0"
                style={{ backgroundColor: cat.color }}
              />
              <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-200">
                {cat.name}
              </span>
              <button
                onClick={() => handleDelete(cat.id)}
                className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Add new */}
      <div className="space-y-3">
        <Input
          label="New Category"
          placeholder="e.g. Health"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
        />
        {/* Color dots */}
        <div className="flex gap-2 flex-wrap">
          {HABIT_COLORS.slice(0, 8).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={clsx(
                "w-7 h-7 rounded-full transition-transform",
                color === c && "ring-2 ring-offset-2 ring-gray-400 scale-110"
              )}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <Button onClick={handleAdd} size="md" fullWidth disabled={!name.trim()}>
          <Plus size={16} />
          Add Category
        </Button>
      </div>
    </div>
  );
}

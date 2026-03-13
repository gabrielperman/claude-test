import { Plus, Tag } from "lucide-react";
import { useHabitStore } from "../store/habitStore";
import { useUIStore } from "../store/uiStore";
import { TopBar } from "../components/layout/TopBar";
import { PageContainer } from "../components/layout/PageContainer";
import { HabitList } from "../components/habit/HabitList";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { CategoryManager } from "../components/category/CategoryManager";

export function HabitsPage() {
  const { habits } = useHabitStore();
  const { openModal, activeModal, closeModal } = useUIStore();

  return (
    <>
      <TopBar
        title="My Habits"
        subtitle={`${habits.length} habit${habits.length !== 1 ? "s" : ""}`}
        action={
          <div className="flex items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => openModal("category-manager")}
              className="!px-2"
            >
              <Tag size={18} />
            </Button>
            <Button
              size="sm"
              onClick={() => openModal("add-habit")}
              className="!px-3 gap-1"
            >
              <Plus size={16} />
              Add
            </Button>
          </div>
        }
      />
      <PageContainer>
        {habits.length === 0 ? (
          <EmptyState
            icon="📋"
            title="No habits yet"
            description="Create your first habit and start tracking your progress."
            action={{ label: "Add Habit", onClick: () => openModal("add-habit") }}
          />
        ) : (
          <div className="px-5 py-4">
            <HabitList habits={habits} />
          </div>
        )}
      </PageContainer>

      {/* Category manager modal */}
      <Modal
        open={activeModal === "category-manager"}
        onClose={closeModal}
        title="Categories"
      >
        <CategoryManager />
      </Modal>
    </>
  );
}

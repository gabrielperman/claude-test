import type { Category } from "../../types/habit";

interface CategoryBadgeProps {
  category: Category;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold"
      style={{
        backgroundColor: `${category.color}22`,
        color: category.color,
      }}
    >
      {category.name}
    </span>
  );
}

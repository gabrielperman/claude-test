import { type ReactNode } from "react";
import { Button } from "./Button";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center gap-4">
      {icon && (
        <div className="text-5xl mb-2 select-none">{icon}</div>
      )}
      <div className="space-y-1.5">
        <h3 className="text-base font-semibold text-gray-800 dark:text-gray-200">{title}</h3>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 max-w-[240px]">{description}</p>
        )}
      </div>
      {action && (
        <Button onClick={action.onClick} size="md">
          {action.label}
        </Button>
      )}
    </div>
  );
}

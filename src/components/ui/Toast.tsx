import { useEffect } from "react";
import { useUIStore } from "../../store/uiStore";

export function Toast() {
  const { toastMessage, clearToast } = useUIStore();

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(clearToast, 2500);
    return () => clearTimeout(t);
  }, [toastMessage, clearToast]);

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none">
      <div className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-4 py-2.5 rounded-2xl shadow-lg text-sm font-medium max-w-xs text-center animate-fade-in">
        {toastMessage}
      </div>
    </div>
  );
}

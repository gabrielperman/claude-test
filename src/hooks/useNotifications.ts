import { useEffect } from "react";
import { usePlatform } from "./usePlatform";

export function useNotifications() {
  const { isAndroid } = usePlatform();

  useEffect(() => {
    initNotifications(isAndroid);
  }, [isAndroid]);

  return { scheduleHabitReminder, cancelHabitReminder };
}

async function initNotifications(isAndroid: boolean) {
  try {
    const { isPermissionGranted, requestPermission, createChannel } = await import(
      "@tauri-apps/plugin-notification"
    );
    const granted = await isPermissionGranted();
    if (!granted) {
      await requestPermission();
    }
    if (isAndroid) {
      await createChannel({
        id: "habit-reminders",
        name: "Habit Reminders",
        description: "Daily habit reminder notifications",
        importance: 4,
        vibration: true,
      });
    }
  } catch {
    // Notifications not available (web dev mode)
  }
}

export async function scheduleHabitReminder(
  habitId: string,
  habitName: string,
  time: string // 'HH:MM'
) {
  try {
    const { sendNotification } = await import("@tauri-apps/plugin-notification");
    const [hour, minute] = time.split(":").map(Number);
    const now = new Date();
    const scheduled = new Date();
    scheduled.setHours(hour, minute, 0, 0);
    if (scheduled <= now) {
      scheduled.setDate(scheduled.getDate() + 1);
    }

    await sendNotification({
      title: "Time to build your habit!",
      body: habitName,
      id: hashId(habitId),
      channelId: "habit-reminders",
    });
  } catch {
    // Notifications not available
  }
}

export async function cancelHabitReminder(habitId: string) {
  try {
    const { cancel } = await import("@tauri-apps/plugin-notification");
    await cancel([{ id: hashId(habitId) }]);
  } catch {
    // Not available
  }
}

function hashId(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

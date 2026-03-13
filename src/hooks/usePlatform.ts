import { useState, useEffect } from "react";

type PlatformType = "android" | "macos" | "windows" | "linux" | "unknown";

let cachedPlatform: PlatformType | null = null;

export function usePlatform() {
  const [platform, setPlatform] = useState<PlatformType>(cachedPlatform ?? "unknown");

  useEffect(() => {
    if (cachedPlatform) {
      setPlatform(cachedPlatform);
      return;
    }
    import("@tauri-apps/plugin-os")
      .then(({ platform: getPlatform }) => getPlatform())
      .then((p) => {
        cachedPlatform = p as PlatformType;
        setPlatform(p as PlatformType);
      })
      .catch(() => {
        // Running in browser/dev without Tauri
        cachedPlatform = "unknown";
      });
  }, []);

  return {
    platform,
    isAndroid: platform === "android",
    isMacOS: platform === "macos",
    isMobile: platform === "android",
  };
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { useMounted } from "@/hooks/useMounted";

/** Non-standard event Chrome fires when the app becomes installable. */
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface PlatformState {
  /** App is already running as an installed standalone app. */
  standalone: boolean;
  /** iOS/iPadOS — no beforeinstallprompt, manual "Add to Home Screen" only. */
  ios: boolean;
}

function readPlatform(): PlatformState {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

  return {
    standalone,
    ios: /iphone|ipad|ipod/i.test(window.navigator.userAgent),
  };
}

export function usePWAInstall() {
  const mounted = useMounted();
  const [platform, setPlatform] = useState<PlatformState>({ standalone: false, ios: false });
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time platform detection
    setPlatform(readPlatform());

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setDeferredPrompt(null);
      setPlatform((prev) => ({ ...prev, standalone: true }));
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<"accepted" | "dismissed" | "unavailable"> => {
    if (!deferredPrompt) return "unavailable";

    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;

      if (choice.outcome === "accepted") {
        setPlatform((prev) => ({ ...prev, standalone: true }));
      }

      return choice.outcome;
    } finally {
      // A beforeinstallprompt event can only be prompted once.
      setDeferredPrompt(null);
    }
  }, [deferredPrompt]);

  return {
    mounted,
    isStandalone: platform.standalone,
    isIOS: platform.ios,
    /** True when the browser has offered a native install prompt we can trigger. */
    canPrompt: !!deferredPrompt,
    promptInstall,
  };
}

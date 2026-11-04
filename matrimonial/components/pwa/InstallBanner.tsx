"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";
import InstallInstructionsModal from "@/components/pwa/InstallInstructionsModal";

const DISMISS_KEY = "haldimehendi_install_banner_dismissed";
const SHOW_DELAY_MS = 2500;

/**
 * Small dismissible "Install App" bar that appears at the bottom of the screen
 * on phones. Triggers the native Chrome prompt when available, otherwise opens
 * the manual add-to-home-screen steps.
 */
export default function InstallBanner() {
  const { mounted, isStandalone, isIOS, canPrompt, promptInstall } = usePWAInstall();
  const [visible, setVisible] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (!mounted || isStandalone) return;

    // Phones/tablets only — desktop has the header/footer install button.
    if (window.matchMedia("(min-width: 768px)").matches) return;

    try {
      if (localStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // localStorage unavailable (private mode) — still show the banner.
    }

    const timer = window.setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [mounted, isStandalone]);

  if (!mounted || isStandalone) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  const handleInstall = async () => {
    if (!canPrompt) {
      setShowHelp(true);
      return;
    }
    setInstalling(true);
    try {
      await promptInstall();
      setVisible(false);
    } catch {
      // Prompt dismissed or already consumed — show manual steps next time.
      setShowHelp(true);
    } finally {
      setInstalling(false);
    }
  };

  return (
    <>
      {visible && (
        <div className="md:hidden fixed inset-x-0 bottom-0 z-[90] px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200 shadow-lg shadow-black/10 px-3 py-2.5">
            <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-extrabold text-gray-900 leading-tight">
                Install Haldimehendi
              </span>
              <span className="block text-[11px] text-gray-500 leading-tight">
                Home screen pe app ki tarah kholo
              </span>
            </span>
            <button
              type="button"
              onClick={handleInstall}
              disabled={installing}
              className="shrink-0 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white text-xs font-bold px-3.5 py-2 transition-colors disabled:opacity-70 cursor-pointer"
            >
              {installing ? "…" : "Install"}
            </button>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss install banner"
              className="shrink-0 p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <InstallInstructionsModal
        open={showHelp}
        isIOS={isIOS}
        onClose={() => setShowHelp(false)}
      />
    </>
  );
}

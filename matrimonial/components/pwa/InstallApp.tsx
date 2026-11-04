"use client";

import { useState } from "react";
import { Download, Smartphone, Loader2 } from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";
import InstallInstructionsModal from "@/components/pwa/InstallInstructionsModal";

interface InstallAppProps {
  /** "button" fits inside coloured headers, "card" for page sections, "footer" for the site footer. */
  variant?: "button" | "card" | "footer";
  className?: string;
}

export default function InstallApp({ variant = "button", className = "" }: InstallAppProps) {
  const { mounted, isStandalone, isIOS, canPrompt, promptInstall } = usePWAInstall();
  const [showHelp, setShowHelp] = useState(false);
  const [installing, setInstalling] = useState(false);

  // Nothing to show while detecting, or when already running as an installed app.
  if (!mounted || isStandalone) return null;

  const handleInstall = async () => {
    if (!canPrompt) {
      // No native prompt available (iOS, or Chrome withholding it) → show manual steps.
      setShowHelp(true);
      return;
    }
    setInstalling(true);
    try {
      await promptInstall();
    } catch {
      // Prompt was dismissed or unavailable — next tap shows manual steps.
    } finally {
      setInstalling(false);
    }
  };

  const trigger =
    variant === "card" ? (
      <button
        type="button"
        onClick={handleInstall}
        disabled={installing}
        className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors disabled:opacity-70 cursor-pointer"
      >
        {installing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>{installing ? "Installing…" : "Install App"}</span>
      </button>
    ) : variant === "footer" ? (
      <button
        type="button"
        onClick={handleInstall}
        disabled={installing}
        className="flex items-center gap-2 px-3 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors w-fit disabled:opacity-70 cursor-pointer"
      >
        {installing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
        <span className="text-left leading-tight">
          <span className="block text-[9px] uppercase tracking-wider text-gray-300">
            Add to home screen
          </span>
          <span className="block text-xs font-semibold">
            {installing ? "Installing…" : "Install App"}
          </span>
        </span>
      </button>
    ) : (
      <button
        type="button"
        onClick={handleInstall}
        disabled={installing}
        className="px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-md text-white font-bold text-xs sm:text-sm border border-white/30 hover:bg-white/25 transition-colors inline-flex items-center gap-2 disabled:opacity-70 cursor-pointer"
      >
        {installing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
        <span>{installing ? "Installing…" : "Install App"}</span>
      </button>
    );

  return (
    <>
      {variant === "card" ? (
        <div className={`bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xs ${className}`}>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Smartphone className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-gray-900 text-base">Install the Haldimehendi App</h3>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase tracking-wide">
                  Free
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Add Haldimehendi to your home screen for one-tap access — full screen, no browser bar,
                and faster loading. Works on Android and iPhone.
              </p>
              {trigger}
            </div>
          </div>
        </div>
      ) : (
        trigger
      )}

      <InstallInstructionsModal
        open={showHelp}
        isIOS={isIOS}
        onClose={() => setShowHelp(false)}
      />
    </>
  );
}

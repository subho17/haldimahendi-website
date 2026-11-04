"use client";

import { useState, type ReactNode } from "react";
import {
  Download,
  Smartphone,
  Share,
  MoreVertical,
  Monitor,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { usePWAInstall } from "@/hooks/usePWAInstall";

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

      {showHelp && (
        <div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setShowHelp(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Install app instructions"
        >
          <div
            className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl max-h-[90dvh] overflow-y-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-gray-900 text-base">Install Haldimehendi</h3>
                  <p className="text-[11px] text-gray-500 font-semibold">Home screen pe app ki tarah</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowHelp(false)}
                aria-label="Close install instructions"
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="mt-5 space-y-3 text-left">
              {isIOS ? (
                <>
                  <Step
                    icon={<Share className="w-4 h-4 text-emerald-700" />}
                    title="Tap the Share icon"
                    detail="Safari toolbar me neeche Share button (square with an arrow up) tap karo."
                  />
                  <Step
                    icon={<MoreVertical className="w-4 h-4 text-emerald-700" />}
                    title='Tap "Add to Home Screen"'
                    detail="Menu ko neeche scroll karo aur Add to Home Screen select karo."
                  />
                  <Step
                    icon={<CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                    title='Tap "Add"'
                    detail="App icon home screen pe aa jayega aur full screen me khulega."
                  />
                </>
              ) : (
                <>
                  <Step
                    icon={<MoreVertical className="w-4 h-4 text-emerald-700" />}
                    title="Open the browser menu"
                    detail="Chrome me upar right corner ka ⋮ (three dots) tap karo."
                  />
                  <Step
                    icon={<Download className="w-4 h-4 text-emerald-700" />}
                    title='Tap "Install app"'
                    detail='Agar "Install app" na dikhe to "Add to Home screen" tap karo.'
                  />
                  <Step
                    icon={<CheckCircle2 className="w-4 h-4 text-emerald-700" />}
                    title="Confirm install"
                    detail='Install / Add tap karo — app home screen pe aa jayega.'
                  />
                </>
              )}
            </ol>

            <p className="mt-5 flex items-start gap-2 text-[11px] text-gray-500 bg-gray-50 border border-gray-100 rounded-xl p-3">
              <Monitor className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              <span>
                Desktop pe address bar ke install icon se, ya browser menu → &quot;Install
                Haldimehendi&quot; se install kar sakte ho.
              </span>
            </p>

            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="mt-5 w-full py-3 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-sm transition-colors cursor-pointer"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function Step({
  icon,
  title,
  detail,
}: {
  icon: ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-gray-900">{title}</span>
        <span className="block text-xs text-gray-500 mt-0.5 leading-relaxed">{detail}</span>
      </span>
    </li>
  );
}

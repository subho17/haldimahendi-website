"use client";

import {
  CheckCircle2,
  Download,
  Monitor,
  MoreVertical,
  Share,
  Smartphone,
  X,
} from "lucide-react";
import type { ReactNode } from "react";

interface InstallInstructionsModalProps {
  open: boolean;
  isIOS: boolean;
  onClose: () => void;
}

/** Manual "add to home screen" steps, used when the browser has no native prompt. */
export default function InstallInstructionsModal({
  open,
  isIOS,
  onClose,
}: InstallInstructionsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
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
            onClick={onClose}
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
                detail="Install / Add tap karo — app home screen pe aa jayega."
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
          onClick={onClose}
          className="mt-5 w-full py-3 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-sm transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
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

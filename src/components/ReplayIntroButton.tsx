"use client";

import { Volume2 } from "lucide-react";
import { useIntroReplay } from "@/components/MotionProvider";

// interactive footer trigger letting visitors replay the crimson drop and crest sound sequence with guaranteed user gesture
export function ReplayIntroButton() {
  const replayIntro = useIntroReplay();

  if (!replayIntro) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={replayIntro}
      className="editorial-link inline-flex min-h-9 items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]"
    >
      <Volume2 size={14} aria-hidden="true" className="text-[var(--accent-text)]" />
      <span>Replay intro with sound</span>
    </button>
  );
}

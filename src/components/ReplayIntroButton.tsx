"use client";

import { Volume2 } from "lucide-react";
import { useIntroReplay } from "@/components/MotionProvider";

// footer trigger letting visitors replay the crimson drop and crest sound sequence with guaranteed user gesture
export function ReplayIntroButton() {
  const replayIntro = useIntroReplay();

  if (!replayIntro) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={replayIntro}
      className="chip min-h-9 cursor-pointer px-3 text-[13px] text-[var(--ink)] transition-colors hover:border-[rgba(245,244,239,0.32)] hover:bg-[rgba(245,244,239,0.06)]"
    >
      <Volume2 size={14} aria-hidden="true" className="text-[var(--accent-text)]" />
      <span>Replay intro with sound</span>
    </button>
  );
}

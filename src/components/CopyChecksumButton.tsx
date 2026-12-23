"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyChecksumButtonProps {
  readonly value: string;
  readonly label?: string;
}

// accessible clipboard copy button for fingerprints and checksums, with a polite status announcement
export function CopyChecksumButton({ value, label = "Copy" }: CopyChecksumButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className="press-target inline-flex min-h-9 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[rgba(245,244,239,0.03)] px-3 py-1 text-[12px] font-semibold text-[var(--ink)] hover:border-[rgba(245,244,239,0.4)] hover:bg-[rgba(245,244,239,0.08)]"
      >
        {status === "copied" ? (
          <Check size={13} className="text-[var(--success)]" aria-hidden="true" />
        ) : (
          <Copy size={13} aria-hidden="true" />
        )}
        <span>{status === "copied" ? "Copied" : label}</span>
      </button>
      <span role="status" aria-live="polite" className="visually-hidden">
        {status === "copied" ? "Copied to clipboard." : status === "failed" ? "Could not copy." : ""}
      </span>
    </div>
  );
}

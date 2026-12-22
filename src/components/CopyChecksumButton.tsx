"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyChecksumButtonProps {
  readonly value: string;
  readonly label?: string;
}

// accessible clipboard copy button with polite status announcement for apk fingerprints
export function CopyChecksumButton({
  value,
  label = "Copy SHA-256",
}: CopyChecksumButtonProps) {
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
        className="press-target inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[rgba(245,244,239,0.03)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--ink)] hover:border-[rgba(245,244,239,0.32)] hover:bg-[rgba(245,244,239,0.07)]"
      >
        {status === "copied" ? (
          <Check size={14} className="text-[var(--success)]" aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
        <span>{status === "copied" ? "Copied" : label}</span>
      </button>
      <span role="status" aria-live="polite" className="visually-hidden">
        {status === "copied"
          ? "SHA-256 checksum copied to clipboard."
          : status === "failed"
            ? "Could not copy SHA-256 checksum."
            : ""}
      </span>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Maximize2, Play, Square } from "lucide-react";
import { cn } from "@/lib/utils";

interface PlayableGameProps {
  readonly title: string;
  readonly src: string;
  readonly poster: string;
  readonly accent: string;
  readonly controls?: readonly string[];
  readonly className?: string;
}

// the real browser build inside a phone frame; the iframe only loads once the visitor presses play
export function PlayableGame({ title, src, poster, accent, controls, className }: PlayableGameProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-10 sm:flex-row sm:items-center sm:justify-center sm:gap-12",
        className
      )}
    >
      <div className="phone w-[min(78vw,320px)] shrink-0 sm:w-[clamp(250px,23vw,330px)]">
        <div className="phone-screen" data-live={playing ? "" : undefined}>
          {playing ? (
            <iframe
              src={src}
              title={`${title}, running in your browser`}
              allow="autoplay; fullscreen; gamepad"
              onLoad={(event) => event.currentTarget.contentWindow?.focus()}
              className="absolute inset-0 h-full w-full border-0 bg-black"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              data-cursor="Play"
              aria-label={`Play ${title} here in your browser`}
              className="group absolute inset-0 block text-left"
            >
              <Image
                src={poster}
                alt=""
                fill
                sizes="330px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05)_35%,rgba(0,0,0,0.8)_100%)]"
              />
              <span className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3 text-[var(--ink)]">
                <span
                  className="grid h-16 w-16 place-items-center rounded-full text-[#0A0B0E] shadow-[0_10px_40px_-8px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundColor: accent }}
                >
                  <Play size={24} fill="currentColor" aria-hidden="true" className="translate-x-0.5" />
                </span>
                <span className="text-[14px] font-semibold">Play it here</span>
              </span>
            </button>
          )}
        </div>
      </div>

      <div className="w-full max-w-[32ch]">
        <p className="text-[13px]" style={{ color: accent }}>
          {playing ? "Now playing" : "The real game, no install"}
        </p>
        <p className="type-h3 mt-1 text-[var(--ink)]">{title}</p>
        {controls && controls.length > 0 && (
          <ul className="mt-5 border-t border-[var(--line)]">
            {controls.map((line) => (
              <li key={line} className="border-b border-[var(--line)] py-3 text-[14px] leading-snug text-[var(--muted)]">
                {line}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-2">
          {playing ? (
            <button type="button" onClick={() => setPlaying(false)} className="btn btn-ghost btn-sm">
              <Square size={13} fill="currentColor" aria-hidden="true" />
              <span>Stop</span>
            </button>
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="btn btn-light btn-sm">
              <Play size={14} fill="currentColor" aria-hidden="true" />
              <span>Play</span>
            </button>
          )}
          <a href={src} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
            <Maximize2 size={14} aria-hidden="true" />
            <span>Full screen</span>
          </a>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-[var(--faint)]">
          Same build as the APK. Progress here is saved in this browser only.
        </p>
      </div>
    </div>
  );
}

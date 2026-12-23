"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useIntroActive } from "@/components/MotionProvider";
import { cn } from "@/lib/utils";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type TextTag = "h1" | "h2" | "h3" | "p" | "span" | "div";

interface SplitTextProps {
  /** use "\n" to force a line break */
  readonly text: string;
  readonly as?: TextTag;
  readonly id?: string;
  readonly className?: string;
  readonly lineClassName?: string;
  readonly delay?: number;
  readonly stagger?: number;
  /** "intro" waits for the intro curtain, "view" waits for the viewport */
  readonly trigger?: "intro" | "view";
}

// masked word-by-word rise; screen readers get the plain sentence once
export function SplitText({
  text,
  as = "span",
  id,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.07,
  trigger = "view",
}: SplitTextProps) {
  const introActive = useIntroActive();
  const Tag = as as React.ElementType;
  const lines = text.split("\n");

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word = {
    hidden: { y: "110%" },
    show: { y: "0%", transition: { duration: 1, ease: EASE_EXPO } },
  };

  const playProps =
    trigger === "intro"
      ? { initial: "hidden", animate: introActive ? "hidden" : "show" }
      : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.35 } };

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <motion.span aria-hidden="true" className="block" variants={container} {...playProps}>
        {lines.map((line, lineIdx) => {
          const words = line.split(" ").filter(Boolean);
          return (
            <span key={lineIdx} className={cn("block", lineClassName)}>
              {words.map((w, wordIdx) => (
                <span key={wordIdx}>
                  <span className="inline-block overflow-hidden py-[0.12em] -my-[0.12em] align-top">
                    <motion.span className="inline-block" variants={word}>
                      {w}
                    </motion.span>
                  </span>
                  {wordIdx < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          );
        })}
      </motion.span>
    </Tag>
  );
}

const wrapRange = (min: number, max: number, value: number) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

interface VelocityMarqueeProps {
  readonly children: React.ReactNode;
  /** percent of one copy per second; negative runs left */
  readonly baseVelocity?: number;
  readonly className?: string;
}

// endless ticker that speeds up with scroll velocity and flips direction with the scroll
export function VelocityMarquee({ children, baseVelocity = -3, className }: VelocityMarqueeProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef, { margin: "200px 0px" });
  const prefersReduced = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrapRange(-50, -25, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (prefersReduced || !inView) {
      return;
    }
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) {
      direction.current = -1;
    } else if (factor > 0) {
      direction.current = 1;
    }
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div ref={rootRef} aria-hidden="true" className={cn("flex overflow-hidden whitespace-nowrap", className)}>
      <motion.div className="flex flex-nowrap whitespace-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

interface LightSweepProps {
  /** comma separated rgb triplet */
  readonly rgb?: string;
  readonly className?: string;
}

// slow searchlight cone swinging from a fixed point at the top edge
export function LightSweep({ rgb = "224, 161, 94", className }: LightSweepProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={cn("pointer-events-none absolute blur-2xl", className)}
      style={{
        background: `conic-gradient(from 0deg at 50% 0%, transparent 0deg 158deg, rgba(${rgb}, 0.16) 172deg, rgba(${rgb}, 0.26) 180deg, rgba(${rgb}, 0.16) 188deg, transparent 202deg 360deg)`,
        transformOrigin: "50% 0%",
      }}
      animate={{ rotate: [-16, 16] }}
      transition={{ duration: 8, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
    />
  );
}

interface MagneticProps {
  readonly children: React.ReactNode;
  readonly strength?: number;
  readonly className?: string;
}

// gently pulls its child toward a fine pointer and eases home on leave, without overshoot
export function Magnetic({ children, strength = 0.14, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useSpring(0, { stiffness: 260, damping: 30, mass: 0.5 });
  const y = useSpring(0, { stiffness: 260, damping: 30, mass: 0.5 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node || event.pointerType !== "mouse") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = node.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ x, y }}
      className={cn("inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}

export type ScrollWordToken = string | { readonly key: string; readonly node: React.ReactNode };

interface ScrollWordsProps {
  readonly tokens: readonly ScrollWordToken[];
  readonly className?: string;
}

// paragraph whose words ink in one by one as it scrolls through the viewport
export function ScrollWords({ tokens, className }: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });

  const pieces = tokens.flatMap((token) =>
    typeof token === "string"
      ? token
          .split(" ")
          .filter(Boolean)
          .map((word, idx) => ({ key: `${word}-${idx}`, node: word as React.ReactNode }))
      : [{ key: token.key, node: token.node }]
  );

  return (
    <p ref={ref} className={className}>
      {pieces.map((piece, idx) => (
        <span key={`${piece.key}-${idx}`}>
          <InkWord progress={scrollYProgress} range={[idx / pieces.length, (idx + 1) / pieces.length]}>
            {piece.node}
          </InkWord>
          {idx < pieces.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}

interface InkWordProps {
  readonly children: React.ReactNode;
  readonly progress: MotionValue<number>;
  readonly range: [number, number];
}

function InkWord({ children, progress, range }: InkWordProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}
    </motion.span>
  );
}

export interface CodeSegment {
  readonly text: string;
  readonly tone?: "tag" | "attr" | "value" | "comment" | "plain";
}

const TONE_CLASS: Record<NonNullable<CodeSegment["tone"]>, string> = {
  tag: "text-[#FF8A7A]",
  attr: "text-[#9AD8F5]",
  value: "text-[#E7C77B]",
  comment: "text-[#6E7480]",
  plain: "text-[var(--ink)]",
};

interface TypedCodeProps {
  readonly lines: readonly (readonly CodeSegment[])[];
  readonly className?: string;
  /** characters per second */
  readonly speed?: number;
}

// code excerpt that types itself out once it scrolls into view
export function TypedCode({ lines, className, speed = 70 }: TypedCodeProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const total = lines.reduce((sum, line) => sum + line.reduce((n, seg) => n + seg.text.length, 0) + 1, 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setTyped(total));
      return () => window.cancelAnimationFrame(id);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const next = Math.min(total, Math.floor(((now - start) / 1000) * speed));
      setTyped(next);
      if (next < total) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, total, speed]);

  const plain = lines.map((line) => line.map((seg) => seg.text).join("")).join("\n");
  const lineLengths = lines.map((line) => line.reduce((n, seg) => n + seg.text.length, 0));
  const lineStarts = lineLengths.map((_, idx) =>
    lineLengths.slice(0, idx).reduce((sum, length) => sum + length + 1, 0)
  );

  return (
    <div ref={ref} className={className}>
      <pre className="sr-only">{plain}</pre>
      <pre aria-hidden="true" className="overflow-x-auto whitespace-pre">
        {lines.map((line, lineIdx) => {
          const lineBudget = typed - lineStarts[lineIdx];
          const showCaret = lineBudget > 0 && lineBudget <= lineLengths[lineIdx];
          return (
            <span key={lineIdx} className="flex">
              <span className="inline-block w-8 shrink-0 text-right text-[#3D424C] select-none">
                {lineIdx + 1}
              </span>
              <span className="pl-5">
                {line.map((seg, segIdx) => {
                  const segStart = line.slice(0, segIdx).reduce((n, s) => n + s.text.length, 0);
                  const shown = seg.text.slice(0, Math.max(0, lineBudget - segStart));
                  return (
                    <span key={segIdx} className={TONE_CLASS[seg.tone ?? "plain"]}>
                      {shown}
                    </span>
                  );
                })}
                {showCaret && <span className="caret" />}
                {typed >= total && lineIdx === lines.length - 1 && <span className="caret" />}
                {"​"}
              </span>
            </span>
          );
        })}
      </pre>
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

type StackWorldId = "midnight" | "cat" | "jungle" | "moon";

interface WorldTheme {
  readonly id: StackWorldId;
  readonly name: string;
  readonly skyTop: string;
  readonly skyBottom: string;
  readonly accent: string;
  readonly blockA: string;
  readonly blockB: string;
  readonly detail: string;
  readonly sceneryFar: string;
  readonly sceneryNear: string;
  readonly light: string;
  readonly moonColor: string;
  readonly caption: string;
}

const WORLDS: readonly WorldTheme[] = [
  {
    id: "midnight",
    name: "Midnight",
    skyTop: "#070B24",
    skyBottom: "#272B6E",
    accent: "#5AD6FF",
    blockA: "#5AD6FF",
    blockB: "#8F7DFF",
    detail: "#E0F2FE",
    sceneryFar: "#1F235C",
    sceneryNear: "#12153D",
    light: "#FFD08A",
    moonColor: "#FFF4D6",
    caption: "Tap or click the tower to drop sliding floors. Line up cleanly for Perfect streaks.",
  },
  {
    id: "cat",
    name: "Cat Town",
    skyTop: "#1A1033",
    skyBottom: "#4D2D61",
    accent: "#FFB36B",
    blockA: "#FFA24D",
    blockB: "#FFCF9A",
    detail: "#B8571C",
    sceneryFar: "#2F2047",
    sceneryNear: "#1A1129",
    light: "#FFD98A",
    moonColor: "#FFF1C9",
    caption: "Every 5 floors opens a checkpoint: bank coins safely or push your multiplier up to 5x.",
  },
  {
    id: "jungle",
    name: "Jungle",
    skyTop: "#04140C",
    skyBottom: "#1D4C2B",
    accent: "#86E05E",
    blockA: "#8FD15E",
    blockB: "#4C9E46",
    detail: "#2E6B2F",
    sceneryFar: "#123B23",
    sceneryNear: "#072010",
    light: "#D9FF7A",
    moonColor: "#F4FFD6",
    caption: "Three consecutive Perfect drops repair lost tower width across all 26 themed worlds.",
  },
  {
    id: "moon",
    name: "Moon Base",
    skyTop: "#02030A",
    skyBottom: "#171B30",
    accent: "#9FD3FF",
    blockA: "#CFD4DE",
    blockB: "#959BAB",
    detail: "#5D6272",
    sceneryFar: "#2A2E3E",
    sceneryNear: "#171A25",
    light: "#9FE7FF",
    moonColor: "#4AA3FF",
    caption: "Includes Daily Challenges with streaks and 30 coin-paying milestone trophies offline.",
  },
];

interface PlacedSlab {
  x: number;
  w: number;
  perfect: boolean;
}

interface FallingSlice {
  x: number;
  y: number;
  w: number;
  vy: number;
  vx: number;
  alpha: number;
}

interface StackEngineState {
  slabs: PlacedSlab[];
  moverX: number;
  moverW: number;
  moverDir: 1 | -1;
  slices: FallingSlice[];
  flashTimer: number;
  score: number;
}

const CANVAS_W = 640;
const CANVAS_H = 360;
const FLOOR_H = 26;

function createInitialStackState(): StackEngineState {
  return {
    slabs: [
      { x: 210, w: 220, perfect: false },
      { x: 214, w: 212, perfect: true },
      { x: 214, w: 212, perfect: false },
    ],
    moverX: 160,
    moverW: 212,
    moverDir: 1,
    slices: [],
    flashTimer: 0,
    score: 3,
  };
}

function drawWorldScene(
  ctx: CanvasRenderingContext2D,
  world: WorldTheme,
  engine: StackEngineState,
  time: number
) {
  const skyGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
  skyGrad.addColorStop(0, world.skyTop);
  skyGrad.addColorStop(1, world.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // subtle twinkling stars across upper sky
  const starPositions = [
    [54, 42],
    [138, 28],
    [224, 58],
    [340, 32],
    [422, 46],
    [578, 38],
    [94, 96],
    [280, 88],
    [464, 92],
    [592, 108],
  ];
  for (let i = 0; i < starPositions.length; i += 1) {
    const [sx, sy] = starPositions[i];
    const alpha = 0.35 + 0.45 * Math.abs(Math.sin(time * 1.4 + i));
    ctx.fillStyle = `rgba(240, 245, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, (i % 2) + 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // glowing celestial body matching world definition
  ctx.save();
  const moonGlow = ctx.createRadialGradient(512, 68, 6, 512, 68, 52);
  moonGlow.addColorStop(0, `${world.moonColor}55`);
  moonGlow.addColorStop(1, `${world.moonColor}00`);
  ctx.fillStyle = moonGlow;
  ctx.beginPath();
  ctx.arc(512, 68, 52, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = world.moonColor;
  ctx.beginPath();
  ctx.arc(512, 68, 22, 0, Math.PI * 2);
  ctx.fill();
  if (world.id === "midnight") {
    ctx.fillStyle = world.skyTop;
    ctx.beginPath();
    ctx.arc(521, 63, 18, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // skyline silhouettes behind tower podium
  const farBuildings = [0, 74, 152, 232, 328, 412, 502, 574];
  ctx.fillStyle = world.sceneryFar;
  for (let i = 0; i < farBuildings.length; i += 1) {
    const bx = farBuildings[i];
    const bh = 68 + ((i * 29) % 58);
    ctx.fillRect(bx, CANVAS_H - bh, 64, bh);
  }

  const nearBuildings = [18, 96, 174, 384, 466, 548];
  ctx.fillStyle = world.sceneryNear;
  for (let i = 0; i < nearBuildings.length; i += 1) {
    const bx = nearBuildings[i];
    const bh = 50 + ((i * 23) % 44);
    ctx.fillRect(bx, CANVAS_H - bh, 68, bh);
    ctx.fillStyle = world.light;
    ctx.fillRect(bx + 12, CANVAS_H - bh + 12, 8, 8);
    ctx.fillRect(bx + 36, CANVAS_H - bh + 20, 8, 8);
    ctx.fillStyle = world.sceneryNear;
  }

  // tower podium base
  const visibleSlabs = engine.slabs.slice(-6);
  const stackBaseY = CANVAS_H - 36;
  ctx.fillStyle = world.sceneryNear;
  ctx.fillRect(190, stackBaseY, 260, 36);
  ctx.fillStyle = world.accent;
  ctx.fillRect(190, stackBaseY, 260, 3);

  // stacked floors with window patterns and trim
  for (let i = 0; i < visibleSlabs.length; i += 1) {
    const slab = visibleSlabs[i];
    const y = stackBaseY - (i + 1) * FLOOR_H;
    const slabGrad = ctx.createLinearGradient(slab.x, y, slab.x + slab.w, y + FLOOR_H);
    slabGrad.addColorStop(0, i % 2 === 0 ? world.blockA : world.blockB);
    slabGrad.addColorStop(1, world.blockB);
    ctx.fillStyle = slabGrad;
    ctx.fillRect(slab.x, y, slab.w, FLOOR_H - 2);

    ctx.fillStyle = world.detail;
    const winStep = 22;
    for (let wx = slab.x + 12; wx < slab.x + slab.w - 14; wx += winStep) {
      ctx.fillRect(wx, y + 7, 10, 10);
    }

    if (slab.perfect) {
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(slab.x, y, slab.w, FLOOR_H - 2);
    }
  }

  // active sliding block oscillating above top floor
  const moverY = stackBaseY - (visibleSlabs.length + 1) * FLOOR_H;
  ctx.fillStyle = world.blockA;
  ctx.fillRect(engine.moverX, moverY, engine.moverW, FLOOR_H - 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(engine.moverX, moverY, engine.moverW, 3);

  // falling sliced overhang shards
  for (let i = 0; i < engine.slices.length; i += 1) {
    const s = engine.slices[i];
    ctx.save();
    ctx.globalAlpha = s.alpha;
    ctx.fillStyle = world.blockB;
    ctx.fillRect(s.x, s.y, s.w, FLOOR_H - 2);
    ctx.restore();
  }

  if (engine.flashTimer > 0) {
    ctx.fillStyle = "#FEF08A";
    ctx.font = "900 13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PERFECT!", CANVAS_W * 0.5, Math.max(36, moverY - 14));
  }

  // compact top hud pill inside simulation canvas
  ctx.fillStyle = "rgba(9, 13, 24, 0.78)";
  ctx.fillRect(16, 16, 178, 34);
  ctx.fillStyle = world.accent;
  ctx.fillRect(16, 16, 4, 34);
  ctx.fillStyle = "#F5F6FF";
  ctx.font = "700 13px sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(`FLOOR ${engine.score}  |  NEXT CHECKPOINT ${Math.ceil(engine.score / 5) * 5}`, 28, 37);
}

// interactive stack or stop canvas stage where visitors can drop floors and cycle worlds
export function StackOrStopStage() {
  const [worldId, setWorldId] = useState<StackWorldId>("midnight");
  const [heightCount, setHeightCount] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<StackEngineState>(createInitialStackState());
  const prefersReduced = useReducedMotion();

  const activeWorld = WORLDS.find((w) => w.id === worldId) ?? WORLDS[0];

  const handleDropBlock = useCallback(() => {
    const st = stateRef.current;
    const top = st.slabs[st.slabs.length - 1];
    const leftEdge = Math.max(top.x, st.moverX);
    const rightEdge = Math.min(top.x + top.w, st.moverX + st.moverW);
    const overlap = rightEdge - leftEdge;

    if (overlap < 18) {
      stateRef.current = createInitialStackState();
      setHeightCount(3);
      return;
    }

    const offset = Math.abs(st.moverX - top.x);
    const isPerfect = offset <= 7;
    const placedX = isPerfect ? top.x : leftEdge;
    const placedW = isPerfect ? top.w : overlap;

    if (!isPerfect && st.moverW - placedW > 4) {
      const cutRight = st.moverX > top.x;
      st.slices.push({
        x: cutRight ? rightEdge : st.moverX,
        y: CANVAS_H - 36 - (Math.min(st.slabs.length, 6) + 1) * FLOOR_H,
        w: st.moverW - placedW,
        vy: 1.5,
        vx: cutRight ? 2.2 : -2.2,
        alpha: 0.9,
      });
    }

    st.slabs.push({ x: placedX, w: placedW, perfect: isPerfect });
    st.moverW = placedW;
    st.moverX = placedX > 220 ? 110 : 350;
    st.score += 1;
    if (isPerfect) {
      st.flashTimer = 0.75;
    }
    setHeightCount(st.score);
  }, []);

  const handleResetStack = useCallback(() => {
    stateRef.current = createInitialStackState();
    setHeightCount(3);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_W * dpr;
    canvas.height = CANVAS_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prefersReduced) {
      drawWorldScene(ctx, activeWorld, stateRef.current, 1.2);
      return;
    }

    let rafId = 0;
    let isVisible = true;
    let prevTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      if (isVisible) {
        const st = stateRef.current;
        const speed = 155 + Math.min(st.score * 6, 120);
        st.moverX += st.moverDir * speed * dt;
        if (st.moverX <= 86) {
          st.moverX = 86;
          st.moverDir = 1;
        } else if (st.moverX + st.moverW >= CANVAS_W - 86) {
          st.moverX = CANVAS_W - 86 - st.moverW;
          st.moverDir = -1;
        }

        if (st.flashTimer > 0) {
          st.flashTimer = Math.max(0, st.flashTimer - dt);
        }

        st.slices = st.slices
          .map((s) => ({
            ...s,
            x: s.x + s.vx,
            y: s.y + s.vy,
            vy: s.vy + 0.35,
            alpha: s.alpha - 0.025,
          }))
          .filter((s) => s.alpha > 0.02 && s.y < CANVAS_H + 30);

        drawWorldScene(ctx, activeWorld, st, now / 1000);
      }
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeWorld, prefersReduced]);

  return (
    <div className="bg-[var(--bg)] p-4 sm:p-6">
      <div className="mb-4 overflow-hidden rounded-[2px] bg-[#070B24]">
        <div className="relative h-24 w-full sm:h-28">
          <Image
            src="/images/stack-or-stop/feature_graphic_1024x500.webp"
            alt="Stack or Stop Midnight skyline promotional illustration"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover object-right opacity-85"
          />
          <div className="hero-dark-scrim absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 flex h-full items-end justify-between px-4 pb-3">
            <span className="text-[13px] font-semibold text-[var(--ink)]">
              Interactive Tower Preview ({activeWorld.name})
            </span>
            <span className="code-token text-[12px] text-[var(--muted)]">
              Height {heightCount}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div role="tablist" aria-label="Stack or Stop themed worlds" className="flex flex-wrap gap-2">
          {WORLDS.map((world) => {
            const active = world.id === worldId;
            return (
              <button
                key={world.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setWorldId(world.id)}
                className={cn(
                  "press-target inline-flex min-h-11 items-center rounded-[2px] px-3.5 py-2 text-[14px] font-semibold transition-colors",
                  active
                    ? "bg-[var(--ink)] text-[var(--bg)]"
                    : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                {world.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleResetStack}
          aria-label="Reset demo tower height"
          className="press-target inline-flex min-h-11 items-center gap-1.5 rounded-[2px] bg-[var(--surface)] px-3 py-2 text-[13px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-strong)]"
        >
          <RotateCcw size={14} aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[2px] bg-[#070B24]">
        <canvas
          ref={canvasRef}
          onClick={handleDropBlock}
          role="img"
          aria-label={`Playable Stack or Stop tower demo in ${activeWorld.name} world. Click Drop Floor button below to stack blocks.`}
          className="block h-auto w-full cursor-pointer"
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[14px] leading-relaxed text-[var(--muted)]">
          {activeWorld.caption}
        </p>
        <button
          type="button"
          onClick={handleDropBlock}
          className="press-target inline-flex min-h-11 shrink-0 items-center justify-center rounded-[2px] bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
        >
          Drop floor
        </button>
      </div>
    </div>
  );
}

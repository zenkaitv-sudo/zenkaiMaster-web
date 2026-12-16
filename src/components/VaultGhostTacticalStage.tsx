"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type ModeId = "back-stun" | "decoy-ping" | "smoke-bomb" | "boss-drone";

interface TacticalMode {
  readonly id: ModeId;
  readonly label: string;
  readonly perk: string;
  readonly description: string;
}

const MODES: readonly TacticalMode[] = [
  {
    id: "back-stun",
    label: "Back-Stun",
    perk: "Shock Glove",
    description:
      "Approach behind a Warden sightline cone while steering to lock the KO reticle and neutralize patrols silently.",
  },
  {
    id: "decoy-ping",
    label: "Decoy Ping",
    perk: "Sonic Repeater",
    description:
      "Trigger a timed acoustic ripple from cover to pull Wardens and flashlights away from Vault Keys.",
  },
  {
    id: "smoke-bomb",
    label: "Smoke Bomb",
    perk: "Smoke Pouches",
    description:
      "Deploy a concealing cloud across open hallways to cross bright searchlights safely.",
  },
  {
    id: "boss-drone",
    label: "Boss & Drone",
    perk: "Late-Campaign Hazards",
    description:
      "Navigate past twin-beam Chief Wardens, spinning Hover Drone sonar rings, timed lasers, and Secret Duct tunnels.",
  },
];

const ARENA_W = 640;
const ARENA_H = 360;

interface NyxRenderParams {
  x: number;
  y: number;
  angle: number;
  stride: number;
  moving: boolean;
  hidden: boolean;
  time: number;
  cloaked?: boolean;
}

interface SeekerRenderParams {
  kind: "warden" | "elite" | "boss" | "drone";
  x: number;
  y: number;
  angle: number;
  stride: number;
  stunned: boolean;
  alert: boolean;
  questionMark?: boolean;
  stunTarget?: boolean;
  time: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function drawArenaFloor(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = "#080C14";
  ctx.fillRect(0, 0, ARENA_W, ARENA_H);

  const tile = 32;
  ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
  ctx.lineWidth = 1;
  for (let x = tile; x < ARENA_W; x += tile) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, ARENA_H);
    ctx.stroke();
  }
  for (let y = tile; y < ARENA_H; y += tile) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(ARENA_W, y);
    ctx.stroke();
  }

  // subtle architectural corner floor vents matching dungeon stealth levels
  const vents = [
    [64, 64],
    [544, 64],
    [64, 288],
    [544, 288],
  ];
  ctx.fillStyle = "rgba(30, 41, 59, 0.45)";
  ctx.strokeStyle = "rgba(71, 85, 105, 0.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < vents.length; i += 1) {
    const [vx, vy] = vents[i];
    ctx.fillRect(vx - 10, vy - 10, 20, 20);
    ctx.strokeRect(vx - 10, vy - 10, 20, 20);
  }
}

function drawBeveledWall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillStyle = "rgba(2, 6, 15, 0.65)";
  ctx.fillRect(x + 4, y + 6, w, h);

  ctx.fillStyle = "#1E293B";
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = "#334155";
  ctx.fillRect(x + 2, y + 2, w - 4, Math.min(8, h - 4));

  ctx.strokeStyle = "#0F172A";
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x, y, w, h);
}

function drawTacticalCrate(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  activeCover: boolean
) {
  ctx.fillStyle = "rgba(2, 6, 15, 0.6)";
  ctx.fillRect(x + 4, y + 5, size, size);

  ctx.fillStyle = "#7C2D12";
  ctx.fillRect(x, y, size, size);

  ctx.strokeStyle = activeCover ? "#34D399" : "#D97706";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, size, size);

  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 6, y + size - 6);
  ctx.lineTo(x + size - 6, y + 6);
  ctx.moveTo(x + 6, y + 6);
  ctx.lineTo(x + size - 6, y + size - 6);
  ctx.stroke();

  if (activeCover) {
    ctx.fillStyle = "#34D399";
    ctx.font = "700 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("COVER SAFE", x + size * 0.5, y - 8);
  }
}

function drawVaultKey(ctx: CanvasRenderingContext2D, x: number, y: number, time: number) {
  const bob = Math.sin(time * 4) * 2.5;
  ctx.save();
  ctx.translate(x, y + bob);

  const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 22);
  glow.addColorStop(0, "rgba(250, 204, 21, 0.45)");
  glow.addColorStop(1, "rgba(250, 204, 21, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#FDE047";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(-6, 0, 5.5, 0, Math.PI * 2);
  ctx.moveTo(-0.5, 0);
  ctx.lineTo(12, 0);
  ctx.moveTo(8, 0);
  ctx.lineTo(8, 4.5);
  ctx.moveTo(11.5, 0);
  ctx.lineTo(11.5, 4.5);
  ctx.stroke();

  ctx.fillStyle = "#FEF08A";
  ctx.font = "700 10px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("VAULT KEY", 0, -16);
  ctx.restore();
}

function drawFlashlightBeam(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  range: number,
  halfSpread: number,
  alert: boolean
) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.arc(x, y, range, angle - halfSpread, angle + halfSpread);
  ctx.closePath();

  const grad = ctx.createRadialGradient(x, y, 6, x, y, range);
  if (alert) {
    grad.addColorStop(0, "rgba(248, 113, 113, 0.56)");
    grad.addColorStop(1, "rgba(239, 68, 68, 0.02)");
  } else {
    grad.addColorStop(0, "rgba(254, 240, 138, 0.48)");
    grad.addColorStop(0.6, "rgba(250, 204, 21, 0.16)");
    grad.addColorStop(1, "rgba(250, 204, 21, 0.01)");
  }
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();
}

function drawNyxCharacter(ctx: CanvasRenderingContext2D, nyx: NyxRenderParams) {
  ctx.save();
  ctx.translate(nyx.x, nyx.y);

  ctx.fillStyle = nyx.hidden ? "rgba(2, 6, 15, 0.25)" : "rgba(2, 6, 15, 0.6)";
  ctx.beginPath();
  ctx.ellipse(0, 6, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  if (nyx.hidden) {
    const ringPulse = 22 + Math.sin(nyx.time * 6) * 1.5;
    ctx.strokeStyle = "rgba(52, 211, 153, 0.85)";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(0, 0, ringPulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.globalAlpha = nyx.hidden || nyx.cloaked ? 0.62 : 1;
  ctx.rotate(nyx.angle);
  ctx.scale(1.22, 1.22);

  const stride = nyx.moving ? Math.sin(nyx.stride) * 4.5 : 0;
  const sway = Math.sin(nyx.time * 6 + nyx.stride) * (nyx.moving ? 3.2 : 1.1);

  // boots
  ctx.fillStyle = "#1E293B";
  ctx.strokeStyle = "#020617";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(4 + stride, -7, 4.5, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(4 - stride, 7, 4.5, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // midnight cloak
  ctx.fillStyle = "#111827";
  ctx.strokeStyle = "#020617";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(4, -12);
  ctx.quadraticCurveTo(-13, -15, -17, -6 + sway * 0.4);
  ctx.quadraticCurveTo(-14, 0, -18, 6 + sway * 0.4);
  ctx.quadraticCurveTo(-12, 15, 4, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // twin cyan tactical scarf ribbons
  ctx.fillStyle = "#06B6D4";
  ctx.beginPath();
  ctx.moveTo(-4, -5);
  ctx.quadraticCurveTo(-14, -10 + sway, -21, -7 + sway * 1.4);
  ctx.lineTo(-18, -3 + sway * 1.2);
  ctx.quadraticCurveTo(-11, -5 + sway * 0.6, -3, -2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#0891B2";
  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.quadraticCurveTo(-13, 9 + sway * 0.8, -20, 6 + sway * 1.3);
  ctx.lineTo(-17, 2 + sway);
  ctx.quadraticCurveTo(-10, 4 + sway * 0.5, -3, 1);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // leather shoulder harnesses
  ctx.strokeStyle = "#92400E";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-5, -9);
  ctx.lineTo(5, -6);
  ctx.moveTo(-5, 9);
  ctx.lineTo(5, 6);
  ctx.stroke();

  // hood
  ctx.fillStyle = "#1F2937";
  ctx.strokeStyle = "#020617";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(11, 0);
  ctx.quadraticCurveTo(8, -9, -4, -8.5);
  ctx.quadraticCurveTo(-10, 0, -4, 8.5);
  ctx.quadraticCurveTo(8, 9, 11, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // dark mask and glowing cyan goggles
  ctx.fillStyle = "#090D16";
  ctx.beginPath();
  ctx.ellipse(6.5, 0, 3.2, 5.2, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = "#22D3EE";
  ctx.shadowBlur = 9;
  ctx.fillStyle = "#67E8F9";
  ctx.beginPath();
  ctx.ellipse(7.2, -2.5, 2.2, 1.5, 0.25, 0, Math.PI * 2);
  ctx.ellipse(7.2, 2.5, 2.2, 1.5, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.restore();
}

function drawSeekerUnit(ctx: CanvasRenderingContext2D, unit: SeekerRenderParams) {
  if (unit.stunTarget && !unit.stunned) {
    const pulse = 0.5 + 0.5 * Math.sin(unit.time * 9);
    const ringR = 26 + pulse * 3;
    ctx.save();
    ctx.strokeStyle = `rgba(34, 211, 238, ${0.65 + pulse * 0.35})`;
    ctx.lineWidth = 2.2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(unit.x, unit.y, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  ctx.save();
  ctx.translate(unit.x, unit.y);

  ctx.fillStyle = "rgba(2, 6, 15, 0.62)";
  ctx.beginPath();
  ctx.ellipse(1, 5, 17, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  if (unit.kind === "drone") {
    ctx.rotate(unit.angle);
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-13, -13);
    ctx.lineTo(13, 13);
    ctx.moveTo(13, -13);
    ctx.lineTo(-13, 13);
    ctx.stroke();

    const rotors = [
      [-13, -13],
      [13, -13],
      [-13, 13],
      [13, 13],
    ];
    ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
    ctx.lineWidth = 1.6;
    for (let r = 0; r < rotors.length; r += 1) {
      ctx.beginPath();
      ctx.arc(
        rotors[r][0],
        rotors[r][1],
        6,
        unit.time * 18,
        unit.time * 18 + Math.PI * 1.4
      );
      ctx.stroke();
    }

    ctx.fillStyle = "#1E293B";
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#67E8F9";
    ctx.beginPath();
    ctx.arc(4.5, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  ctx.rotate(unit.angle);
  const isBoss = unit.kind === "boss";
  const isElite = unit.kind === "elite" || isBoss;
  const sc = isBoss ? 1.38 : 1.18;
  ctx.scale(sc, sc);
  if (unit.stunned) {
    ctx.globalAlpha = 0.65;
  }

  const stride = unit.stunned ? 0 : Math.sin(unit.stride) * 3.5;

  // tactical boots
  ctx.fillStyle = "#27272A";
  ctx.strokeStyle = "#09090B";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(4 + stride, -8, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(4 - stride, 8, 5, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // flashlight arm and torch
  ctx.fillStyle = "#334155";
  ctx.beginPath();
  ctx.moveTo(2, 7);
  ctx.lineTo(13, 9);
  ctx.lineTo(13, 13);
  ctx.lineTo(0, 12);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#64748B";
  ctx.fillRect(9, 7, 11, 5);
  ctx.strokeRect(9, 7, 11, 5);
  ctx.fillStyle = unit.stunned ? "#475569" : "#FEF08A";
  ctx.fillRect(19, 6.5, 2.5, 6);

  // pauldrons
  ctx.fillStyle = "#3F3F46";
  ctx.beginPath();
  ctx.ellipse(0, -10.5, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 10.5, 7, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isElite ? "#FACC15" : "#F97316";
  ctx.fillRect(-3, -12.5, 5, 2.6);
  ctx.fillRect(-3, 9.8, 5, 2.6);

  // torso tactical vest
  ctx.fillStyle = isElite ? "#B91C1C" : "#EA580C";
  ctx.strokeStyle = "#090D16";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(0, 0, 10.5, 11.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // radio and antenna
  ctx.fillStyle = "#18181B";
  ctx.fillRect(-5, -10, 5, 4);
  ctx.strokeStyle = "#71717A";
  ctx.beginPath();
  ctx.moveTo(-4, -10);
  ctx.lineTo(-9, -14);
  ctx.stroke();

  // helmet and amber tactical visor
  ctx.fillStyle = isElite ? "#18181B" : "#27272A";
  ctx.strokeStyle = isElite ? "#FACC15" : "#09090B";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(1, 0, 9.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.shadowColor = unit.alert ? "#EF4444" : "#F59E0B";
  ctx.shadowBlur = 7;
  ctx.fillStyle = unit.alert ? "#F87171" : "#FBBF24";
  ctx.beginPath();
  ctx.arc(2.5, 0, 7.6, -0.78, 0.78);
  ctx.lineTo(6.2, 2.2);
  ctx.arc(2.5, 0, 5.2, 0.55, -0.55, true);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.restore();

  if (unit.stunned) {
    ctx.fillStyle = "#38BDF8";
    ctx.font = "900 11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("KO", unit.x, unit.y - 29);
    for (let k = 0; k < 3; k += 1) {
      const ang = unit.time * 5 + (k * Math.PI * 2) / 3;
      ctx.fillStyle = "#FDE047";
      ctx.beginPath();
      ctx.arc(
        unit.x + Math.cos(ang) * 15,
        unit.y - 18 + Math.sin(ang) * 4.5,
        2.4,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  } else if (unit.questionMark) {
    ctx.fillStyle = "#FB923C";
    ctx.font = "900 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("?", unit.x, unit.y - 26);
  }
}

function drawTacticalScene(
  ctx: CanvasRenderingContext2D,
  mode: ModeId,
  t: number,
  pointer: { x: number; y: number } | null
) {
  drawArenaFloor(ctx);

  if (mode === "back-stun") {
    const cycle = (t % 4.6) / 4.6;
    drawBeveledWall(ctx, 96, 68, 170, 28);
    drawBeveledWall(ctx, 370, 260, 170, 28);
    drawTacticalCrate(ctx, 102, 212, 46, cycle < 0.16);
    drawVaultKey(ctx, 514, 102, t);

    const stunPhase = cycle >= 0.48 && cycle < 0.88;
    const sparkPhase = cycle >= 0.44 && cycle < 0.54;
    const wardenX = lerp(320, 392, clamp01(cycle / 0.44));
    const wardenY = 178;

    let nyxX = 125;
    let nyxY = 235;
    let nyxAngle = -0.3;
    let nyxHidden = false;

    if (cycle < 0.16) {
      nyxHidden = true;
    } else if (cycle < 0.46) {
      const p = clamp01((cycle - 0.16) / 0.3);
      nyxX = lerp(125, wardenX - 38, p);
      nyxY = lerp(235, wardenY, p);
      nyxAngle = Math.atan2(wardenY - nyxY, wardenX - 38 - nyxX);
    } else if (cycle < 0.88) {
      const p = clamp01((cycle - 0.56) / 0.32);
      nyxX = lerp(wardenX - 38, 500, p);
      nyxY = lerp(wardenY, 126, p);
      nyxAngle = Math.atan2(126 - wardenY, 500 - (wardenX - 38));
    } else {
      const p = clamp01((cycle - 0.88) / 0.12);
      nyxX = lerp(500, 125, p);
      nyxY = lerp(126, 235, p);
      nyxHidden = p > 0.7;
    }

    if (pointer) {
      nyxAngle = Math.atan2(pointer.y - nyxY, pointer.x - nyxX);
    }

    if (!stunPhase) {
      drawFlashlightBeam(ctx, wardenX + 10, wardenY, 0, 165, 0.38, false);
    }

    drawSeekerUnit(ctx, {
      kind: "warden",
      x: wardenX,
      y: wardenY,
      angle: 0,
      stride: cycle < 0.44 ? t * 6 : 0,
      stunned: stunPhase,
      alert: false,
      stunTarget: !stunPhase && cycle >= 0.25,
      time: t,
    });

    if (sparkPhase) {
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(nyxX + 14, nyxY);
      ctx.lineTo(nyxX + 26, nyxY - 8);
      ctx.lineTo(wardenX - 18, wardenY + 6);
      ctx.lineTo(wardenX - 4, wardenY);
      ctx.stroke();
    }

    drawNyxCharacter(ctx, {
      x: nyxX,
      y: nyxY,
      angle: nyxAngle,
      stride: t * 8.5,
      moving: cycle >= 0.16 && !sparkPhase,
      hidden: nyxHidden,
      time: t,
    });
    return;
  }

  if (mode === "decoy-ping") {
    const cycle = (t % 4.8) / 4.8;
    drawBeveledWall(ctx, 210, 126, 22, 130);
    drawBeveledWall(ctx, 210, 126, 118, 22);
    drawTacticalCrate(ctx, 102, 114, 46, cycle < 0.56);
    drawVaultKey(ctx, 152, 276, t);

    const pingX = 508;
    const pingY = 98;
    const pingWave = ((t * 1.35) % 1) * 46;
    ctx.strokeStyle = `rgba(250, 204, 21, ${0.85 * (1 - pingWave / 46)})`;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(pingX, pingY, 8 + pingWave, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FDE047";
    ctx.beginPath();
    ctx.arc(pingX, pingY, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "700 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("PING LURE", pingX, pingY + 20);

    const lureProgress = clamp01((cycle - 0.18) / 0.58);
    const wardenX = lerp(290, 446, lureProgress);
    const wardenY = lerp(244, 134, lureProgress);
    const wardenAngle =
      cycle < 0.18
        ? Math.PI * 0.85
        : Math.atan2(pingY - wardenY, pingX - wardenX);

    drawFlashlightBeam(ctx, wardenX, wardenY, wardenAngle, 150, 0.36, false);
    drawSeekerUnit(ctx, {
      kind: "warden",
      x: wardenX,
      y: wardenY,
      angle: wardenAngle,
      stride: t * 6.5,
      stunned: false,
      alert: false,
      questionMark: cycle >= 0.18 && cycle < 0.72,
      time: t,
    });

    const dashProgress = clamp01((cycle - 0.56) / 0.32);
    const nyxX = cycle < 0.56 ? 125 : lerp(125, 152, dashProgress);
    const nyxY = cycle < 0.56 ? 137 : lerp(137, 260, dashProgress);
    const nyxAngle = cycle < 0.56 ? 0.5 : Math.PI * 0.44;

    drawNyxCharacter(ctx, {
      x: nyxX,
      y: nyxY,
      angle: pointer ? Math.atan2(pointer.y - nyxY, pointer.x - nyxX) : nyxAngle,
      stride: t * 8,
      moving: cycle >= 0.56,
      hidden: cycle < 0.56,
      time: t,
    });
    return;
  }

  if (mode === "smoke-bomb") {
    const cycle = (t % 4.6) / 4.6;
    drawBeveledWall(ctx, 272, 42, 24, 88);
    drawBeveledWall(ctx, 272, 232, 24, 88);
    drawTacticalCrate(ctx, 90, 157, 46, cycle < 0.16);

    const smokeCx = 286;
    const smokeCy = 180;
    const smokeGrow = clamp01((cycle - 0.14) / 0.2);
    const smokeFade = cycle > 0.84 ? 1 - clamp01((cycle - 0.84) / 0.16) : 1;
    const puffs = [
      [0, 0, 68],
      [-32, -16, 46],
      [30, -18, 44],
      [-26, 20, 42],
      [28, 22, 46],
    ];

    if (smokeGrow > 0.02) {
      for (let i = 0; i < puffs.length; i += 1) {
        const [ox, oy, baseR] = puffs[i];
        const px = smokeCx + ox * smokeGrow + Math.sin(t * 2 + i) * 4;
        const py = smokeCy + oy * smokeGrow + Math.cos(t * 2.3 + i) * 3;
        const r = baseR * smokeGrow;
        const grad = ctx.createRadialGradient(px, py, 6, px, py, r);
        grad.addColorStop(0, `rgba(148, 163, 184, ${0.56 * smokeFade})`);
        grad.addColorStop(0.65, `rgba(71, 85, 105, ${0.36 * smokeFade})`);
        grad.addColorStop(1, "rgba(30, 41, 59, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = `rgba(125, 211, 252, ${0.85 * smokeFade})`;
      ctx.font = "700 10px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SMOKE HIDDEN", smokeCx, smokeCy - 74);
    }

    const sweep = Math.PI + Math.sin(t * 1.4) * 0.42;
    drawFlashlightBeam(ctx, 496, 180, sweep, 210, 0.34, false);
    drawSeekerUnit(ctx, {
      kind: "elite",
      x: 506,
      y: 180,
      angle: sweep,
      stride: 0,
      stunned: false,
      alert: false,
      time: t,
    });

    const p = clamp01((cycle - 0.14) / 0.7);
    const nyxX = cycle < 0.14 ? 113 : lerp(113, 470, p);
    const nyxY = cycle < 0.14 ? 180 : lerp(180, 294, clamp01((p - 0.55) / 0.45));
    const inSmoke = nyxX > 210 && nyxX < 365;
    drawNyxCharacter(ctx, {
      x: nyxX,
      y: nyxY,
      angle: pointer
        ? Math.atan2(pointer.y - nyxY, pointer.x - nyxX)
        : nyxX > 365
          ? 0.52
          : 0,
      stride: t * 9,
      moving: cycle >= 0.14,
      hidden: cycle < 0.14 || inSmoke,
      cloaked: inSmoke,
      time: t,
    });
    return;
  }

  // boss and drone late campaign hazard diorama
  const cycle = (t % 5.2) / 5.2;
  drawBeveledWall(ctx, 290, 56, 22, 92);
  drawBeveledWall(ctx, 290, 220, 22, 86);

  // laser barrier between pillar walls
  const laserActive = Math.sin(t * 3.1) > -0.25;
  if (laserActive) {
    ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(301, 148);
    ctx.lineTo(301, 220);
    ctx.stroke();

    ctx.strokeStyle = "rgba(254, 202, 202, 0.7)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(301, 148);
    ctx.lineTo(301, 220);
    ctx.stroke();
  }

  // paired secret duct hatches bypassing laser wall
  const ducts = [
    [130, 286],
    [400, 286],
  ];
  for (let d = 0; d < ducts.length; d += 1) {
    const [dx, dy] = ducts[d];
    ctx.fillStyle = "#0F172A";
    ctx.strokeStyle = "#38BDF8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(dx, dy, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#7DD3FC";
    ctx.font = "700 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DUCT", dx, dy + 28);
  }

  // hover security drone sonar rings
  const droneX = 186 + Math.cos(t * 1.1) * 42;
  const droneY = 114 + Math.sin(t * 1.6) * 18;
  const sonarR = 16 + ((t * 0.9) % 1) * 58;
  ctx.strokeStyle = `rgba(56, 189, 248, ${0.75 * (1 - (sonarR - 16) / 58)})`;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(droneX, droneY, sonarR, 0, Math.PI * 2);
  ctx.stroke();

  drawSeekerUnit(ctx, {
    kind: "drone",
    x: droneX,
    y: droneY,
    angle: t * 1.4,
    stride: 0,
    stunned: false,
    alert: false,
    time: t,
  });

  // twin beam chief warden boss
  const bossAngle = Math.PI + Math.sin(t * 1.15) * 0.34;
  const bossX = 486;
  const bossY = 176;
  drawFlashlightBeam(ctx, bossX, bossY, bossAngle - 0.3, 182, 0.25, true);
  drawFlashlightBeam(ctx, bossX, bossY, bossAngle + 0.3, 182, 0.25, true);
  drawSeekerUnit(ctx, {
    kind: "boss",
    x: bossX,
    y: bossY,
    angle: bossAngle,
    stride: t * 4,
    stunned: false,
    alert: true,
    time: t,
  });

  // nyx slipping through paired duct bypass
  let nyxX = 130;
  let nyxY = 236;
  let nyxHidden = false;
  if (cycle < 0.35) {
    const p = clamp01(cycle / 0.35);
    nyxX = lerp(96, 130, p);
    nyxY = lerp(224, 286, p);
  } else if (cycle < 0.5) {
    nyxX = 400;
    nyxY = 286;
    nyxHidden = true;
  } else {
    const p = clamp01((cycle - 0.5) / 0.5);
    nyxX = lerp(400, 560, p);
    nyxY = lerp(286, 260, p);
  }

  drawNyxCharacter(ctx, {
    x: nyxX,
    y: nyxY,
    angle: pointer ? Math.atan2(pointer.y - nyxY, pointer.x - nyxX) : -0.15,
    stride: t * 8.5,
    moving: !nyxHidden,
    hidden: nyxHidden,
    time: t,
  });
}

// interactive vault ghost stealth arena running real articulated character and flashlight rendering
export function VaultGhostTacticalStage() {
  const [activeId, setActiveId] = useState<ModeId>("back-stun");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReduced = useReducedMotion();

  const activeMode = MODES.find((item) => item.id === activeId) ?? MODES[0];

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
    canvas.width = ARENA_W * dpr;
    canvas.height = ARENA_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (prefersReduced) {
      drawTacticalScene(ctx, activeId, 1.4, null);
      return;
    }

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const renderFrame = (now: number) => {
      if (isVisible) {
        const elapsedSec = (now - startTime) / 1000;
        drawTacticalScene(ctx, activeId, elapsedSec, pointerRef.current);
      }
      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeId, prefersReduced]);

  const handlePointerMove = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    pointerRef.current = {
      x: ((event.clientX - rect.left) / rect.width) * ARENA_W,
      y: ((event.clientY - rect.top) / rect.height) * ARENA_H,
    };
  };

  return (
    <div className="bg-[var(--bg)] p-4 sm:p-6">
      <div className="mb-4 overflow-hidden rounded-[2px] bg-[#070B12]">
        <div className="relative h-24 w-full sm:h-28">
          <Image
            src="/images/vault-ghost/hero_duel.webp"
            alt="Nyx in midnight cloak and cyan goggles facing an armored Warden patrol"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover object-center opacity-80"
          />
          <div className="hero-dark-scrim absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 flex h-full items-end justify-between px-4 pb-3">
            <span className="text-[13px] font-semibold text-[var(--ink)]">
              Nyx vs Armored Wardens
            </span>
            <span className="code-token text-[12px] text-[var(--muted)]">
              Live engine preview
            </span>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Vault Ghost stealth mechanics"
        className="flex flex-wrap gap-2 pb-4"
      >
        {MODES.map((mode) => {
          const active = mode.id === activeId;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(mode.id)}
              className={cn(
                "press-target inline-flex min-h-11 items-center rounded-[2px] px-3.5 py-2 text-[14px] font-semibold transition-colors",
                active
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]"
              )}
            >
              {mode.label}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-[2px] bg-[#080C14]">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => {
            pointerRef.current = null;
          }}
          role="img"
          aria-label={`Animated Vault Ghost tactical demonstration of ${activeMode.label}`}
          className="block h-auto w-full cursor-crosshair"
        />
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="editorial-heading text-lg font-semibold text-[var(--ink)]">
            {activeMode.label}
          </p>
          <span className="text-[13px] font-medium text-[var(--accent-text)]">
            {activeMode.perk}
          </span>
        </div>
        <p className="text-[14px] leading-relaxed text-[var(--muted)]">
          {activeMode.description}
        </p>
      </div>
    </div>
  );
}

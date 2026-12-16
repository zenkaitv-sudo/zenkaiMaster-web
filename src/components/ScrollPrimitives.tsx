"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ScrollPrintParallaxProps {
  children: React.ReactNode;
  fromY?: number;
  toY?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
}

// continuous scroll-scrubbed vertical offset and subtle scale creating layered print depth
export function ScrollPrintParallax({
  children,
  fromY = 24,
  toY = -24,
  scaleFrom = 1,
  scaleTo = 1,
  className,
}: ScrollPrintParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [fromY, toY]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [scaleFrom, scaleTo]
  );

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}

interface ScrollPrintShutterProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

// print shutter reveal opening media frames cleanly from bottom edge as they enter view
export function ScrollPrintShutter({
  children,
  className,
  delay = 0,
}: ScrollPrintShutterProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(0 0 38% 0)", scale: 1.05, opacity: 0 }}
      whileInView={{ clipPath: "inset(0 0 0% 0)", scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialMaskHeadingProps {
  children: React.ReactNode;
  className?: string;
}

// masked baseline rise for section headings entering the viewport
export function EditorialMaskHeading({
  children,
  className,
}: EditorialMaskHeadingProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.68, ease: EASE_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface EditorialRevealRowProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
}

// staggered scroll entrance keeping initial text readable while creating clear upward motion
export function EditorialRevealRow({
  children,
  className,
  delay = 0,
  offsetY = 38,
}: EditorialRevealRowProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ y: offsetY, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EASE_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface InkScrollStatementProps {
  children: React.ReactNode;
  className?: string;
}

// scroll-linked ink fill shifting editorial statements from slate to bright archival ink
export function InkScrollStatement({
  children,
  className,
}: InkScrollStatementProps) {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.92", "center 0.52"],
  });

  const color = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["#F2F2ED", "#F2F2ED"] : ["#8E95A3", "#F2F2ED"]
  );

  return (
    <div ref={targetRef}>
      <motion.div style={{ color }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}

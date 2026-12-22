"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useIntroActive } from "@/components/MotionProvider";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface IntroRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  offsetY?: number;
}

// hero entrance held back while the intro curtain covers the page, then rising into place.
// markup never branches on reduced motion so server and client html always match;
// MotionConfig reducedMotion="user" drops the transforms and keeps a plain fade.
export function IntroReveal({
  children,
  className,
  delay = 0,
  offsetY = 36,
}: IntroRevealProps) {
  const introActive = useIntroActive();

  return (
    <motion.div
      initial={{ y: offsetY, opacity: 0 }}
      animate={introActive ? { y: offsetY, opacity: 0 } : { y: 0, opacity: 1 }}
      transition={{
        duration: introActive ? 0.2 : 1,
        delay: introActive ? 0 : delay,
        ease: EASE_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollPrintParallaxProps {
  children: React.ReactNode;
  fromY?: number;
  toY?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
  innerClassName?: string;
}

// continuous scroll-scrubbed vertical offset and subtle scale creating layered print depth
export function ScrollPrintParallax({
  children,
  fromY = 24,
  toY = -24,
  scaleFrom = 1,
  scaleTo = 1,
  className,
  innerClassName,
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
      <motion.div style={{ y, scale }} className={innerClassName}>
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

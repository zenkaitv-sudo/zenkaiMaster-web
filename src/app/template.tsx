"use client";

import { motion } from "motion/react";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";

interface RouteTemplateProps {
  children: React.ReactNode;
}

const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// ink curtain lifting off each newly entered route, echoing the intro's exit;
// reduced-motion visitors skip it entirely via motion-reduce and MotionConfig
export default function Template({ children }: RouteTemplateProps) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.8, delay: 0.1, ease: EASE_IN_OUT }}
        className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center bg-[var(--footer)] motion-reduce:hidden"
      >
        <motion.span
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.35, ease: EASE_IN_OUT }}
        >
          <ZenkaiLogoMark size={52} />
        </motion.span>
        <span className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--accent)]" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </>
  );
}

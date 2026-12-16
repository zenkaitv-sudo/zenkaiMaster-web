"use client";

import { motion, useReducedMotion } from "motion/react";

interface RouteTemplateProps {
  children: React.ReactNode;
}

// subtle editorial page entrance played on app router route transitions
export default function Template({ children }: RouteTemplateProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.84, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

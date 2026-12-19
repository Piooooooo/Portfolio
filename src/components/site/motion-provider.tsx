"use client";

import { MotionConfig } from "framer-motion";

/**
 * reducedMotion="user" makes every Framer Motion component follow the OS
 * setting. The CSS rules in globals.css only cover CSS animations - JS-driven
 * inline styles need this.
 */
export default function MotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

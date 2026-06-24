"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ThinkinBoutYouThoughtType } from "@/data/thinkinBoutYouHotspots";

const typeGlowMap: Record<ThinkinBoutYouThoughtType, string> = {
  confession:
    "radial-gradient(circle at 50% 48%, rgba(255,122,65,0.18), transparent 36%)",
  message:
    "radial-gradient(circle at 35% 46%, rgba(99,164,255,0.18), transparent 32%)",
  distance:
    "radial-gradient(circle at 18% 42%, rgba(90,140,255,0.18), transparent 34%)",
  memory:
    "radial-gradient(circle at 24% 74%, rgba(255,175,110,0.18), transparent 32%)",
  nostalgia:
    "radial-gradient(circle at 68% 37%, rgba(255,190,130,0.16), transparent 28%)",
  loop:
    "radial-gradient(circle at 68% 58%, rgba(255,118,72,0.2), transparent 30%)",
  ambient:
    "radial-gradient(circle at 88% 78%, rgba(255,140,70,0.18), transparent 30%)",
};

const defaultGlow =
  "radial-gradient(circle at 50% 55%, rgba(255,130,70,0.1), transparent 40%)";

interface AmbientSceneOverlayProps {
  activeType?: ThinkinBoutYouThoughtType;
}

export function AmbientSceneOverlay({ activeType }: AmbientSceneOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeGlow =
    activeType && typeGlowMap[activeType]
      ? typeGlowMap[activeType]
      : defaultGlow;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.02),rgba(0,0,0,0.22))]" />

      <motion.div
        key={activeType ?? "default"}
        className="absolute inset-0 mix-blend-screen"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.7 }}
        style={{ background: activeGlow }}
      />

      <motion.div
        className="absolute inset-0 bg-orange-500/8 mix-blend-screen"
        animate={
          prefersReducedMotion ? { opacity: 0.08 } : { opacity: [0.05, 0.14, 0.05] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.04)_0px,rgba(255,255,255,0.04)_1px,transparent_1px,transparent_4px)] opacity-[0.05]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(0,0,0,0.24)_100%)]" />
    </div>
  );
}

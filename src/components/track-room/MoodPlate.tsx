"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";

interface MoodPlateProps {
  track: Track;
  className?: string;
  fill?: boolean;
}

function buildGradient(colors: string[]) {
  if (colors.length === 0) {
    return "linear-gradient(135deg, #c2590a 0%, #e8782a 50%, #f5e6c8 100%)";
  }
  if (colors.length === 1) {
    return `linear-gradient(135deg, ${colors[0]} 0%, ${colors[0]} 100%)`;
  }

  const stops = colors
    .map((color, index) => {
      const percent = (index / (colors.length - 1)) * 100;
      return `${color} ${percent}%`;
    })
    .join(", ");

  return `linear-gradient(145deg, ${stops})`;
}

export function MoodPlate({ track, className, fill = false }: MoodPlateProps) {
  const prefersReducedMotion = useReducedMotion();
  const gradient = buildGradient(track.colorMood);

  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden",
        fill && "h-full min-h-0",
        className,
      )}
      aria-label={`Mood plate for ${track.title}`}
    >
      <div
        className={cn(
          "vignette w-full",
          fill ? "h-full min-h-[40vh]" : "aspect-[16/10] md:aspect-[21/9]",
        )}
      >
        {prefersReducedMotion ? (
          <div
            className="absolute inset-0"
            style={{ background: gradient }}
            aria-hidden="true"
          />
        ) : (
          <motion.div
            className="absolute inset-[-20%]"
            style={{ background: gradient }}
            aria-hidden="true"
            animate={{
              scale: [1, 1.04, 1],
              rotate: [0, 1.5, 0],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        {/* Soft noise layer for texture */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage: "url(/textures/grain.svg)",
            backgroundSize: "256px 256px",
          }}
          aria-hidden="true"
        />
      </div>

      <figcaption className="sr-only">
        Abstract color mood visualization for {track.title}
      </figcaption>
    </figure>
  );
}

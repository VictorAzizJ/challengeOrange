"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";

interface MemoryWeatherMoodPlateProps {
  track: Track;
  className?: string;
}

const CLOUD_SHAPES = [
  { x: "15%", y: "20%", w: "38%", h: "28%", delay: 0 },
  { x: "55%", y: "12%", w: "32%", h: "22%", delay: 1.2 },
  { x: "35%", y: "45%", w: "45%", h: "30%", delay: 0.6 },
  { x: "70%", y: "55%", w: "28%", h: "24%", delay: 1.8 },
];

export function MemoryWeatherMoodPlate({
  track,
  className,
}: MemoryWeatherMoodPlateProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <figure
      className={cn("relative w-full overflow-hidden", className)}
      aria-label={`Mood plate for ${track.title}`}
    >
      <div className="vignette aspect-[16/10] w-full md:aspect-[21/9]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, #c2590a 0%, #d4a5a5 28%, #7bb8c9 62%, #3d2b1f 100%)",
          }}
          aria-hidden="true"
        />

        {CLOUD_SHAPES.map((cloud, index) =>
          prefersReducedMotion ? (
            <div
              key={index}
              className="pointer-events-none absolute rounded-full opacity-30 blur-2xl"
              style={{
                left: cloud.x,
                top: cloud.y,
                width: cloud.w,
                height: cloud.h,
                background:
                  index % 2 === 0
                    ? "radial-gradient(ellipse, rgba(245,230,200,0.5) 0%, transparent 70%)"
                    : "radial-gradient(ellipse, rgba(123,184,201,0.4) 0%, transparent 70%)",
              }}
              aria-hidden="true"
            />
          ) : (
            <motion.div
              key={index}
              className="pointer-events-none absolute rounded-full opacity-30 blur-2xl"
              style={{
                left: cloud.x,
                top: cloud.y,
                width: cloud.w,
                height: cloud.h,
                background:
                  index % 2 === 0
                    ? "radial-gradient(ellipse, rgba(245,230,200,0.5) 0%, transparent 70%)"
                    : "radial-gradient(ellipse, rgba(123,184,201,0.4) 0%, transparent 70%)",
              }}
              aria-hidden="true"
              animate={{
                x: [0, 12, -8, 0],
                y: [0, -10, 6, 0],
                scale: [1, 1.06, 0.96, 1],
              }}
              transition={{
                duration: 14 + index * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: cloud.delay,
              }}
            />
          ),
        )}

        {!prefersReducedMotion && (
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[55%] w-[18%] -translate-x-1/2 -translate-y-1/3 opacity-20"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(250,247,242,0.35) 40%, rgba(194,89,10,0.25) 100%)",
              clipPath:
                "polygon(30% 100%, 45% 60%, 55% 60%, 70% 100%, 50% 100%, 50% 0%, 50% 0%)",
            }}
            aria-hidden="true"
            animate={{ rotate: [0, 3, -2, 0], scaleY: [1, 1.05, 0.98, 1] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.1] mix-blend-overlay"
          style={{
            backgroundImage: "url(/textures/grain.svg)",
            backgroundSize: "256px 256px",
          }}
          aria-hidden="true"
        />
      </div>

      <figcaption className="sr-only">
        Abstract storm and memory visualization for {track.title}
      </figcaption>
    </figure>
  );
}

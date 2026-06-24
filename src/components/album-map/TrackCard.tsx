"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";

interface TrackCardProps {
  track: Track;
  index: number;
  isLast: boolean;
}

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function formatRoomNumber(number: number) {
  return String(number).padStart(2, "0");
}

export function TrackCard({ track, index, isLast }: TrackCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const Wrapper = prefersReducedMotion ? "article" : motion.article;

  return (
    <div className="relative flex flex-col items-center">
      <Wrapper
        {...(!prefersReducedMotion && {
          variants: cardVariants,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, margin: "-60px" },
          custom: index,
        })}
        className="w-full max-w-2xl"
      >
        <Link
          href={`/tracks/${track.slug}`}
          className={cn(
            "group relative block overflow-hidden rounded-sm border border-ink/8 bg-paper shadow-sm",
            "transition-[transform,box-shadow,border-color] duration-300 ease-out",
            "hover:scale-[1.02] hover:border-orange-burn/25 hover:shadow-[0_12px_40px_-12px_rgba(194,89,10,0.18)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
          )}
        >
          {/* Color swatch strip */}
          <div className="flex h-3 w-full" aria-hidden="true">
            {track.colorMood.map((color) => (
              <span
                key={color}
                className="flex-1"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          <div className="px-6 py-6 md:px-8 md:py-7">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-caption mb-2 text-orange-burn">
                  Room {formatRoomNumber(track.number)}
                </p>
                <h2 className="font-display mb-1 text-xl tracking-wide text-ink transition-colors group-hover:text-deep-brown md:text-2xl">
                  {track.title}
                </h2>
                <p className="text-sm italic text-ink/55 md:text-base">
                  {track.roomSubtitle}
                </p>
              </div>

              {/* Mini color palette preview */}
              <div
                className="hidden shrink-0 gap-1 sm:flex"
                aria-hidden="true"
              >
                {track.colorMood.slice(0, 4).map((color) => (
                  <span
                    key={color}
                    className="h-8 w-3 rounded-sm border border-ink/5"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Museum label preview — revealed on hover */}
            <div
              className={cn(
                "mt-0 max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out",
                "group-hover:mt-5 group-hover:max-h-32 group-hover:opacity-100",
                "group-focus-visible:mt-5 group-focus-visible:max-h-32 group-focus-visible:opacity-100",
              )}
            >
              <div className="border-t border-ink/6 pt-5">
                <p className="text-caption mb-2 text-ink/40">Museum Label</p>
                <p className="text-sm leading-relaxed text-deep-brown/80 md:text-base">
                  {track.museumLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Subtle warm glow on hover */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-burn/0 via-transparent to-orange-sunset/0 opacity-0 transition-opacity duration-300 group-hover:opacity-[0.06]"
            aria-hidden="true"
          />
        </Link>
      </Wrapper>

      {/* Sequential walk affordance */}
      {!isLast && (
        <div
          className="flex flex-col items-center py-6 text-ink/20"
          aria-hidden="true"
        >
          <div className="h-10 w-px bg-gradient-to-b from-ink/15 to-ink/5" />
          <svg
            className="mt-1 h-4 w-4 text-orange-burn/40"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M8 3v10M4 9l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </div>
  );
}

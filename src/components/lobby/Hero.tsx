"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { JoinBroadcast } from "@/components/lobby/JoinBroadcast";
import { tracks } from "@/data/tracks";
import { cn } from "@/lib/utils";

const firstTrack = tracks[0];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.1,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const primaryButtonClassName = cn(
  "text-caption inline-flex min-w-[11rem] items-center justify-center rounded-sm border border-champagne/30 bg-champagne/10 px-8 py-4 text-paper backdrop-blur-sm transition-colors",
  "hover:border-champagne/50 hover:bg-champagne/20 hover:text-paper",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
);

const secondaryButtonClassName = cn(
  "text-caption inline-flex min-w-[11rem] items-center justify-center rounded-sm border border-paper/25 bg-ink/30 px-8 py-4 text-paper/90 backdrop-blur-sm transition-colors",
  "hover:border-champagne/40 hover:bg-ink/45 hover:text-paper",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
);

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = prefersReducedMotion ? "div" : motion.div;

  return (
    <div className="relative z-10 flex min-h-[calc(100svh-4.75rem)] flex-col items-center justify-center px-6 py-16 text-center">
      <Wrapper
        {...(!prefersReducedMotion && {
          initial: "hidden",
          animate: "visible",
        })}
        className="max-w-4xl"
      >
        <motion.p
          variants={prefersReducedMotion ? undefined : fadeUp}
          custom={0}
          className="text-caption mb-6 text-champagne/90"
        >
          An Exhibition
        </motion.p>

        <motion.h1
          variants={prefersReducedMotion ? undefined : fadeUp}
          custom={1}
          className="text-display-md sm:text-display-lg lg:text-display-xl mb-4 text-paper drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]"
        >
          NO SIGNAL STILL FEELING
        </motion.h1>

        <motion.p
          variants={prefersReducedMotion ? undefined : fadeUp}
          custom={2}
          className="text-body-lg font-display mb-14 italic text-champagne/85 drop-shadow-[0_1px_12px_rgba(0,0,0,0.35)]"
        >
          A Broadcast in Orange
        </motion.p>

        <motion.div
          variants={prefersReducedMotion ? undefined : fadeUp}
          custom={3}
          className="mx-auto max-w-xl"
        >
          <p className="text-body-lg mb-8 text-paper/75 drop-shadow-[0_1px_8px_rgba(0,0,0,0.3)]">
            Step into the lobby to browse themes and objects, or walk straight
            into the first room.
          </p>

          <nav
            aria-label="Exhibition entry"
            className="flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#lobby"
              variants={prefersReducedMotion ? undefined : fadeUp}
              custom={4}
              className={secondaryButtonClassName}
            >
              Step into the Lobby
            </motion.a>

            <motion.div
              variants={prefersReducedMotion ? undefined : fadeUp}
              custom={5}
            >
              <Link
                href={`/tracks/${firstTrack.slug}`}
                className={primaryButtonClassName}
              >
                Walk Through
              </Link>
            </motion.div>
          </nav>

          <JoinBroadcast />
        </motion.div>
      </Wrapper>
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Doc } from "../../../convex/_generated/dataModel";
import { cn } from "@/lib/utils";

interface GuestbookWallProps {
  convexAvailable: boolean;
  entries?: Doc<"guestbook">[] | undefined;
}

function formatDate(timestamp: number) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(timestamp));
}

export function GuestbookWall({ convexAvailable, entries }: GuestbookWallProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!convexAvailable) {
    return (
      <div className="rounded-sm border border-dashed border-ink/15 bg-paper-texture px-6 py-12 text-center">
        <p className="text-caption mb-3 text-orange-burn">Guestbook wall</p>
        <p className="text-body-lg text-ink/60">
          Connect Convex to display visitor notes on the archive wall.
        </p>
      </div>
    );
  }

  if (entries === undefined) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-40 animate-pulse rounded-sm border border-ink/8 bg-ink/5"
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="rounded-sm border border-ink/10 bg-paper-texture px-6 py-12 text-center">
        <p className="font-display text-lg text-ink/70">
          The wall is quiet — be the first to leave a note.
        </p>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2" aria-label="Guestbook entries">
      {entries.map((entry, index) => {
        const Card = prefersReducedMotion ? "li" : motion.li;

        return (
          <Card
            key={entry._id}
            {...(!prefersReducedMotion && {
              initial: { opacity: 0, y: 12 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, margin: "-40px" },
              transition: {
                delay: Math.min(index * 0.05, 0.3),
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              },
            })}
            className={cn(
              "flex flex-col rounded-sm border border-ink/10 bg-paper p-5 shadow-[0_1px_0_rgba(26,26,26,0.04)]",
              index % 5 === 0 && "sm:rotate-[-0.4deg]",
              index % 7 === 0 && "sm:rotate-[0.35deg]",
            )}
          >
            <p className="text-caption mb-3 text-orange-burn">{entry.prompt}</p>
            <blockquote className="font-display mb-4 flex-1 text-lg leading-snug text-deep-brown">
              &ldquo;{entry.reflection}&rdquo;
            </blockquote>
            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-ink/6 pt-3 text-xs text-ink/45">
              <span>{formatDate(entry.createdAt)}</span>
              {entry.room && (
                <span className="text-caption text-ink/40">{entry.room}</span>
              )}
            </footer>
          </Card>
        );
      })}
    </ul>
  );
}

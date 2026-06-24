"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";
import { CriticalEssay } from "./CriticalEssay";
import { MuseumLabel } from "./MuseumLabel";
import { ObjectShelf } from "./ObjectShelf";
import { ThemeTags } from "./ThemeTags";

interface InsightDrawerProps {
  track: Track;
  className?: string;
  panelClassName?: string;
}

function PlacardIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
    >
      <rect x="2" y="3" width="12" height="9" rx="0.5" />
      <path d="M5 6h6M5 8.5h4" strokeLinecap="round" />
      <path d="M8 12v1.5" strokeLinecap="round" />
    </svg>
  );
}

export function InsightDrawer({
  track,
  className,
  panelClassName,
}: InsightDrawerProps) {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    panelRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls={open ? titleId : undefined}
        aria-haspopup="dialog"
        className={cn(
          "fixed right-0 top-1/2 z-40 flex -translate-y-1/2 items-center gap-2 rounded-l-sm border border-r-0 border-[var(--room-border)] bg-[var(--room-surface)]/90 px-3 py-3 text-[var(--room-text)] shadow-sm backdrop-blur-md transition-[border-color,background-color,box-shadow] hover:border-[var(--room-accent)]/25 hover:bg-[var(--room-surface)] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--room-accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--room-surface)]",
          className,
        )}
      >
        <PlacardIcon />
        <span className="text-caption hidden text-[var(--room-text-muted)] sm:inline">
          Curator&apos;s Insight
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close curator insight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
              className="fixed inset-0 z-50 bg-ink/25 backdrop-blur-[2px]"
              onClick={close}
            />

            <motion.aside
              ref={panelRef}
              id={titleId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${titleId}-heading`}
              tabIndex={-1}
              initial={
                prefersReducedMotion ? false : { x: "100%", opacity: 0.9 }
              }
              animate={{ x: 0, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { x: "100%", opacity: 0.9 }}
              transition={transition}
              className={cn(
                "fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)] shadow-2xl outline-none md:max-w-lg",
                panelClassName,
              )}
            >
              <header className="flex shrink-0 items-center justify-between border-b border-[var(--room-border)] px-6 py-5">
                <div>
                  <p
                    id={`${titleId}-heading`}
                    className="text-caption text-[var(--room-accent)]"
                  >
                    Curator&apos;s Insight
                  </p>
                  <p className="room-theme__display mt-1 text-lg tracking-wide text-[var(--room-text)]">
                    {track.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close insight panel"
                  className="flex size-8 items-center justify-center rounded-sm text-[var(--room-text-muted)] transition-colors hover:bg-[var(--room-text)]/5 hover:text-[var(--room-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--room-accent)]/50"
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    ×
                  </span>
                </button>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto px-6 py-8">
                <div className="space-y-10">
                  <MuseumLabel label={track.museumLabel} variant="embedded" />
                  <ThemeTags
                    themeIds={track.themes}
                    variant="embedded"
                  />
                  <ObjectShelf
                    objectIds={track.objects}
                    variant="compact"
                  />
                  <CriticalEssay
                    title={track.title}
                    essay={track.essay}
                    variant="collapsible"
                  />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

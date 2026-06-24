"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { isTrackRoom } from "@/lib/routes";
import { cn } from "@/lib/utils";

const DISMISS_KEY = "exhibition-lobby-pill-dismissed";
const SCROLL_THRESHOLD = 120;

export function LobbyPill() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(sessionStorage.getItem(DISMISS_KEY) === "true");
  }, []);

  useEffect(() => {
    if (!isTrackRoom(pathname) || dismissed) {
      return;
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, dismissed]);

  const dismiss = useCallback(() => {
    sessionStorage.setItem(DISMISS_KEY, "true");
    setDismissed(true);
  }, []);

  if (!isTrackRoom(pathname) || dismissed) {
    return null;
  }

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.div
          key="lobby-pill"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          transition={transition}
          className="fixed bottom-6 left-6 z-50"
        >
          <div
            className={cn(
              "flex items-center gap-1 rounded-full border border-ink/8 bg-paper/85 pl-4 pr-1 py-1.5 shadow-sm backdrop-blur-md",
            )}
          >
            <Link
              href="/"
              className="text-caption whitespace-nowrap text-ink/70 transition-colors hover:text-orange-burn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Lobby
            </Link>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss lobby shortcut"
              className="flex size-7 shrink-0 items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              <span aria-hidden="true" className="text-xs leading-none">
                ×
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

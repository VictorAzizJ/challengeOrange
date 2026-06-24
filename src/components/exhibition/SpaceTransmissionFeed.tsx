"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  getExperienceMembershipSnapshot,
  joinExperience,
  subscribeExperienceMembership,
} from "@/lib/experienceMembership";
import {
  formatCountdown,
  getNextTransmission,
  TRANSMISSION_INTERVAL_MS,
} from "@/lib/transmissionPool";
import {
  EMPTY_VISITOR_TRANSMISSIONS,
  getLocalTransmissionsSnapshot,
  subscribeLocalTransmissions,
} from "@/lib/visitorTransmissions";
import { LeaveTransmissionPrompt } from "./LeaveTransmissionPrompt";

const TYPING_INTERVAL_MS = 36;
const PLACEHOLDER_SIGNAL_ID = "------";

function randomSignalId() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

export type TransmissionPhase = "receiving" | "complete";

interface SpaceTransmissionFeedProps {
  onPhaseChange?: (phase: TransmissionPhase) => void;
  canLeaveTransmission?: boolean;
  onLeaveTransmission?: (text: string) => Promise<void>;
  showJoinPrompt?: boolean;
}

export function SpaceTransmissionFeed({
  onPhaseChange,
  canLeaveTransmission = false,
  onLeaveTransmission,
  showJoinPrompt = false,
}: SpaceTransmissionFeedProps) {
  const joined = useSyncExternalStore(
    subscribeExperienceMembership,
    getExperienceMembershipSnapshot,
    () => false,
  );
  const visitorTransmissions = useSyncExternalStore(
    subscribeLocalTransmissions,
    getLocalTransmissionsSnapshot,
    () => EMPTY_VISITOR_TRANSMISSIONS,
  );
  const prefersReducedMotion = useReducedMotion();
  const [fullText, setFullText] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [signalId, setSignalId] = useState(PLACEHOLDER_SIGNAL_ID);
  const [phase, setPhase] = useState<TransmissionPhase>("receiving");
  const [secondsUntilNext, setSecondsUntilNext] = useState(
    TRANSMISSION_INTERVAL_MS / 1000,
  );
  const indexRef = useRef(0);
  const nextAtRef = useRef(0);
  const visitorPoolRef = useRef(visitorTransmissions);

  visitorPoolRef.current = visitorTransmissions;

  const setPhaseWithCallback = useCallback(
    (next: TransmissionPhase) => {
      setPhase(next);
      onPhaseChange?.(next);
    },
    [onPhaseChange],
  );

  const deliverTransmission = useCallback(() => {
    setFullText(getNextTransmission(visitorPoolRef.current));
    setSignalId(randomSignalId());
    indexRef.current = 0;
    setDisplayedText("");
    setPhaseWithCallback("receiving");
    nextAtRef.current = Date.now() + TRANSMISSION_INTERVAL_MS;
    setSecondsUntilNext(TRANSMISSION_INTERVAL_MS / 1000);
  }, [setPhaseWithCallback]);

  useEffect(() => {
    nextAtRef.current = Date.now() + TRANSMISSION_INTERVAL_MS;
    deliverTransmission();

    const intervalId = window.setInterval(
      deliverTransmission,
      TRANSMISSION_INTERVAL_MS,
    );
    return () => window.clearInterval(intervalId);
  }, [deliverTransmission]);

  useEffect(() => {
    const tick = () => {
      setSecondsUntilNext(
        Math.max(0, Math.ceil((nextAtRef.current - Date.now()) / 1000)),
      );
    };

    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!fullText) return;

    if (prefersReducedMotion) {
      setDisplayedText(fullText);
      setPhaseWithCallback("complete");
      return;
    }

    setDisplayedText("");
    indexRef.current = 0;
    setPhaseWithCallback("receiving");

    const intervalId = window.setInterval(() => {
      indexRef.current += 1;
      const next = fullText.slice(0, indexRef.current);
      setDisplayedText(next);

      if (indexRef.current >= fullText.length) {
        window.clearInterval(intervalId);
        setPhaseWithCallback("complete");
      }
    }, TYPING_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [fullText, prefersReducedMotion, setPhaseWithCallback]);

  const countdown = formatCountdown(secondsUntilNext);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-24 left-4 right-4 z-40 md:bottom-28 md:left-8 md:right-auto md:w-[min(32rem,90vw)]"
      aria-live="polite"
      aria-label="Incoming space transmission"
    >
      <div className="relative overflow-hidden rounded-md border border-cyan-300/20 bg-black/75 p-4 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur-md md:p-5">
        <div
          className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(34,211,238,0.04)_0px,rgba(34,211,238,0.04)_1px,transparent_1px,transparent_3px)]"
          aria-hidden="true"
        />

        <div className="relative font-mono">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.58rem] uppercase tracking-[0.35em] text-cyan-200/55 md:text-[0.62rem]">
            <span className="flex items-center gap-2">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${
                  phase === "receiving"
                    ? "animate-pulse bg-cyan-300"
                    : "bg-cyan-300/40"
                }`}
                aria-hidden="true"
              />
              incoming transmission
            </span>
            <span className="flex items-center gap-3 text-orange-200/45">
              <span>T-{countdown}</span>
              <span>sig-{signalId}</span>
            </span>
          </div>

          <p className="mt-1 text-[0.55rem] uppercase tracking-[0.28em] text-orange-200/35 md:text-[0.58rem]">
            deep space relay // memory weather channel
          </p>

          <p className="mt-4 min-h-[4.5rem] text-sm leading-relaxed text-cyan-50/90 md:mt-5 md:min-h-[5rem] md:text-base md:leading-relaxed">
            <span className="text-cyan-300/50">&gt;&nbsp;</span>
            {displayedText}
            {phase === "receiving" && (
              <span className="ml-0.5 inline-block animate-pulse text-cyan-300">
                ▌
              </span>
            )}
          </p>

          <p className="mt-3 text-[0.55rem] uppercase tracking-[0.28em] text-cyan-200/30 md:text-[0.58rem]">
            {phase === "receiving"
              ? `// decoding signal... next in T-${countdown}`
              : `// transmission decoded — next signal T-${countdown}`}
          </p>

          {canLeaveTransmission && onLeaveTransmission && (
            <LeaveTransmissionPrompt onSubmit={onLeaveTransmission} />
          )}

          {showJoinPrompt && !joined && (
            <button
              type="button"
              onClick={() => joinExperience()}
              className="mt-3 text-left text-[0.55rem] uppercase tracking-[0.28em] text-cyan-200/35 transition hover:text-cyan-200/55 md:text-[0.58rem]"
            >
              + tune in to leave a transmission
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}

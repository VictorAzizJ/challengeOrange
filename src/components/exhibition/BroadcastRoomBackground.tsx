"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import {
  getBroadcastStoryState,
  getStoryBackgroundImage,
  type BroadcastStoryState,
} from "@/data/thinkinBoutYouBroadcast";
import "@/styles/thinkin-bout-you-broadcast.css";

function useBroadcastStoryState(): BroadcastStoryState {
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const startedAt = performance.now();
    const tick = () => setElapsedMs(performance.now() - startedAt);
    tick();
    const id = window.setInterval(tick, 120);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => getBroadcastStoryState(elapsedMs), [elapsedMs]);
}

function BroadcastSignalLossOverlay({
  intensity,
  phase,
}: {
  intensity: number;
  phase: BroadcastStoryState["phase"];
}) {
  if (intensity <= 0.02) {
    return null;
  }

  const isHeavy = intensity > 0.55;
  const showLabel = phase === "signalLoss" || phase === "reconnect";

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[2]"
      style={{ opacity: intensity }}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 tb-broadcast-error__frame ${
          isHeavy ? "tb-broadcast-error__frame--heavy" : ""
        }`}
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.55)_0px,rgba(0,0,0,0.55)_2px,transparent_2px,transparent_4px)] opacity-70" />
        <div className="absolute inset-0 tb-broadcast-error__static opacity-35 mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,80,40,0.18), transparent 35%, rgba(80,160,255,0.18))",
          }}
        />
      </div>

      {showLabel ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="tb-broadcast-error__label font-mono text-[0.65rem] uppercase tracking-[0.55em] text-orange-100/90 md:text-xs">
            {phase === "reconnect"
              ? "Reacquiring signal…"
              : "Signal lost // relay offline"}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function StoryBackgroundImage({
  src,
  glitchIntensity,
  phase,
}: {
  src: string;
  glitchIntensity: number;
  phase: BroadcastStoryState["phase"];
}) {
  const prefersReducedMotion = useReducedMotion();
  const isGlitching = glitchIntensity > 0.35 && !prefersReducedMotion;

  return (
    <div
      className={`absolute inset-0 ${isGlitching ? "tb-broadcast-error__jitter" : ""}`}
      style={
        isGlitching
          ? {
              filter: `saturate(${1 + glitchIntensity * 0.35}) contrast(${1 + glitchIntensity * 0.25})`,
            }
          : undefined
      }
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion
              ? 0.8
              : phase === "broadcastReveal"
                ? 0.01
              : phase === "signalLoss" || phase === "reconnect"
                ? 0.35
                : 1.4,
            ease: "easeInOut",
          }}
        >
          <Image
            src={src}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function BroadcastRoomBackground() {
  const story = useBroadcastStoryState();
  const src = getStoryBackgroundImage(story);

  return (
    <div className="absolute inset-0 bg-black" aria-hidden="true">
      <StoryBackgroundImage
        src={src}
        glitchIntensity={story.glitchIntensity}
        phase={story.phase}
      />

      {story.blackoutOpacity > 0 ? (
        <div
          className="pointer-events-none absolute inset-0 z-[1] bg-black"
          style={{ opacity: story.blackoutOpacity }}
          aria-hidden="true"
        />
      ) : null}

      <BroadcastSignalLossOverlay
        intensity={story.glitchIntensity}
        phase={story.phase}
      />
    </div>
  );
}

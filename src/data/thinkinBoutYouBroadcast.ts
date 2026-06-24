export const STATION_IMAGE = "/exhibition/thinkin-bout-you/room-station.png";
export const BROADCAST_IMAGE = "/exhibition/thinkin-bout-you/room-broadcast.png";

export const AFTERMATH_FRAMES = [
  "/exhibition/thinkin-bout-you/aftermath-05.png",
  "/exhibition/thinkin-bout-you/aftermath-04.png",
  "/exhibition/thinkin-bout-you/aftermath-03.png",
  "/exhibition/thinkin-bout-you/aftermath-02.png",
  "/exhibition/thinkin-bout-you/aftermath-01.png",
] as const;

/** One full narrative loop: room → blackout → breach → signal loss → drift → reconnect. */
export const BROADCAST_STORY_TIMING = {
  stationHoldMs: 48_000,
  broadcastRevealMs: 4_500,
  signalLossMs: 4_500,
  aftermathFrameMs: 7_000,
  reconnectMs: 3_500,
} as const;

export function getBroadcastCycleDurationMs() {
  const {
    stationHoldMs,
    broadcastRevealMs,
    signalLossMs,
    aftermathFrameMs,
    reconnectMs,
  } = BROADCAST_STORY_TIMING;

  return (
    stationHoldMs +
    broadcastRevealMs +
    signalLossMs +
    AFTERMATH_FRAMES.length * aftermathFrameMs +
    reconnectMs
  );
}

export type BroadcastStoryPhase =
  | "station"
  | "broadcastReveal"
  | "signalLoss"
  | "aftermath"
  | "reconnect";

export interface BroadcastStoryState {
  phase: BroadcastStoryPhase;
  aftermathIndex: number;
  /** 0–1 progress within the current phase */
  phaseProgress: number;
  /** 0–1 glitch intensity for overlays */
  glitchIntensity: number;
  /** 0–1 black overlay during the breach reveal */
  blackoutOpacity: number;
}

export function getBroadcastStoryState(elapsedMs: number): BroadcastStoryState {
  const cycleMs = getBroadcastCycleDurationMs();
  const t = ((elapsedMs % cycleMs) + cycleMs) % cycleMs;
  const {
    stationHoldMs,
    broadcastRevealMs,
    signalLossMs,
    aftermathFrameMs,
    reconnectMs,
  } = BROADCAST_STORY_TIMING;
  const aftermathTotalMs = AFTERMATH_FRAMES.length * aftermathFrameMs;

  if (t < stationHoldMs) {
    return {
      phase: "station",
      aftermathIndex: 0,
      phaseProgress: t / stationHoldMs,
      glitchIntensity: 0,
      blackoutOpacity: 0,
    };
  }

  const revealStart = stationHoldMs;
  if (t < revealStart + broadcastRevealMs) {
    const progress = (t - revealStart) / broadcastRevealMs;
    const blackoutOpacity =
      progress < 0.42
        ? progress / 0.42
        : Math.max(0, 1 - (progress - 0.42) / 0.58);

    return {
      phase: "broadcastReveal",
      aftermathIndex: 0,
      phaseProgress: progress,
      glitchIntensity: 0,
      blackoutOpacity,
    };
  }

  const signalStart = revealStart + broadcastRevealMs;
  if (t < signalStart + signalLossMs) {
    const progress = (t - signalStart) / signalLossMs;
    return {
      phase: "signalLoss",
      aftermathIndex: 0,
      phaseProgress: progress,
      glitchIntensity: Math.min(1, 0.25 + progress * 1.1),
      blackoutOpacity: 0,
    };
  }

  const aftermathStart = signalStart + signalLossMs;
  if (t < aftermathStart + aftermathTotalMs) {
    const local = t - aftermathStart;
    const index = Math.min(
      AFTERMATH_FRAMES.length - 1,
      Math.floor(local / aftermathFrameMs),
    );
    const progress = (local % aftermathFrameMs) / aftermathFrameMs;

    return {
      phase: "aftermath",
      aftermathIndex: index,
      phaseProgress: progress,
      glitchIntensity: 0.08,
      blackoutOpacity: 0,
    };
  }

  const reconnectStart = aftermathStart + aftermathTotalMs;
  const progress = (t - reconnectStart) / reconnectMs;

  return {
    phase: "reconnect",
    aftermathIndex: AFTERMATH_FRAMES.length - 1,
    phaseProgress: progress,
    glitchIntensity: Math.max(0, 1 - progress * 1.2),
    blackoutOpacity: 0,
  };
}

export function getStoryBackgroundImage(state: BroadcastStoryState): string {
  if (state.phase === "station") {
    return STATION_IMAGE;
  }

  if (state.phase === "broadcastReveal") {
    return state.phaseProgress < 0.42 ? STATION_IMAGE : BROADCAST_IMAGE;
  }

  if (state.phase === "signalLoss") {
    return state.phaseProgress > 0.55
      ? AFTERMATH_FRAMES[0]
      : BROADCAST_IMAGE;
  }

  if (state.phase === "aftermath") {
    return AFTERMATH_FRAMES[state.aftermathIndex];
  }

  return state.phaseProgress > 0.45 ? STATION_IMAGE : AFTERMATH_FRAMES.at(-1)!;
}

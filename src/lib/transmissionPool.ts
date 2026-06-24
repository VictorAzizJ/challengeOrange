import { thinkinBoutYouThoughts } from "@/data/thinkinBoutYouThoughts";

let lastIndex = -1;

export function getNextTransmission(
  visitorTransmissions: readonly string[] = [],
): string {
  const pool = [...thinkinBoutYouThoughts, ...visitorTransmissions].filter(
    Boolean,
  );

  if (pool.length === 0) {
    return "Signal lost. Still feeling.";
  }

  if (pool.length === 1) {
    return pool[0];
  }

  let nextIndex = Math.floor(Math.random() * pool.length);
  while (nextIndex === lastIndex) {
    nextIndex = Math.floor(Math.random() * pool.length);
  }

  lastIndex = nextIndex;
  return pool[nextIndex];
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds);
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export const TRANSMISSION_INTERVAL_MS = 60_000;

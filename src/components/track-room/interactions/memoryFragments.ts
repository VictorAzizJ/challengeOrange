export interface MemoryFragment {
  id: string;
  text: string;
  /** Normalized position within the canvas (0–1) */
  x: number;
  y: number;
  /** Parallax depth — higher values drift more */
  depth: number;
}

export const MEMORY_FRAGMENTS: MemoryFragment[] = [
  {
    id: "still",
    text: "Do you think about me still?",
    x: 0.22,
    y: 0.32,
    depth: 0.35,
  },
  {
    id: "tornado",
    text: "A tornado flew around my room",
    x: 0.68,
    y: 0.22,
    depth: 0.65,
  },
  {
    id: "months",
    text: "It's been a few months...",
    x: 0.38,
    y: 0.58,
    depth: 0.5,
  },
  {
    id: "thinking",
    text: "I was just thinking...",
    x: 0.72,
    y: 0.52,
    depth: 0.8,
  },
  {
    id: "ceiling",
    text: "The ceiling spins when you're not here",
    x: 0.18,
    y: 0.72,
    depth: 0.4,
  },
  {
    id: "blinds",
    text: "Orange light through the blinds",
    x: 0.52,
    y: 0.78,
    depth: 0.7,
  },
];

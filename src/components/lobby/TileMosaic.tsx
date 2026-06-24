"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

const TILE_COLORS = [
  "#c2590a",
  "#e8782a",
  "#f5e6c8",
  "#d4842a",
  "#a64b08",
  "#f0a878",
  "#e84530",
  "#b85c14",
  "#ff9f5a",
  "#8f3f06",
] as const;

const COLS = 10;
const ROWS = 7;

function seededValue(index: number, salt: number) {
  return ((index * 9301 + salt * 49297) % 233280) / 233280;
}

interface TileConfig {
  id: number;
  color: string;
  colSpan: number;
  rowSpan: number;
  delay: number;
  duration: number;
  minOpacity: number;
  maxOpacity: number;
  flicker: boolean;
}

function buildTiles(): TileConfig[] {
  return Array.from({ length: COLS * ROWS }, (_, i) => {
    const r1 = seededValue(i, 1);
    const r2 = seededValue(i, 2);
    const r3 = seededValue(i, 3);
    const r4 = seededValue(i, 4);
    const r5 = seededValue(i, 5);

    return {
      id: i,
      color: TILE_COLORS[i % TILE_COLORS.length],
      colSpan: r1 > 0.88 ? 2 : 1,
      rowSpan: r2 > 0.92 ? 2 : 1,
      delay: r3 * 4,
      duration: 2.5 + r4 * 3,
      minOpacity: 0.12 + r5 * 0.35,
      maxOpacity: 0.55 + r2 * 0.45,
      flicker: r1 > 0.78 && r1 < 0.86,
    };
  });
}

export function TileMosaic() {
  const prefersReducedMotion = useReducedMotion();
  const tiles = useMemo(() => buildTiles(), []);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-deep-brown"
      aria-hidden="true"
    >
      <div
        className="grid h-full w-full gap-[3px] p-[3px]"
        style={{
          gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
        }}
      >
        {tiles.map((tile) => {
          const style = {
            gridColumn: `span ${tile.colSpan}`,
            gridRow: `span ${tile.rowSpan}`,
            backgroundColor: tile.color,
          };

          if (prefersReducedMotion) {
            return (
              <div
                key={tile.id}
                className="rounded-[2px]"
                style={{ ...style, opacity: tile.maxOpacity * 0.75 }}
              />
            );
          }

          return (
            <motion.div
              key={tile.id}
              className="rounded-[2px]"
              style={style}
              initial={{ opacity: tile.minOpacity, scale: 1 }}
              animate={
                tile.flicker
                  ? {
                      opacity: [
                        tile.minOpacity,
                        tile.maxOpacity,
                        tile.minOpacity * 0.5,
                        tile.maxOpacity,
                        tile.minOpacity,
                      ],
                      scale: [1, 1.02, 0.98, 1.01, 1],
                    }
                  : {
                      opacity: [tile.minOpacity, tile.maxOpacity, tile.minOpacity],
                      scale: [1, 1.015, 1],
                    }
              }
              transition={{
                duration: tile.duration,
                delay: tile.delay,
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "mirror",
              }}
            />
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/20 to-ink/60" />
      <div className="vignette pointer-events-none absolute inset-0" />
    </div>
  );
}

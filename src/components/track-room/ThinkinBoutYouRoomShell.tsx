"use client";

import { ThinkinBoutYouExperience } from "@/components/exhibition/ThinkinBoutYouExperience";
import type { Track } from "@/data/tracks";
import { getAdjacentTracks } from "@/data/tracks";
import { cn } from "@/lib/utils";
import { RoomNavigation } from "./RoomNavigation";

interface ThinkinBoutYouRoomShellProps {
  track: Track;
}

export function ThinkinBoutYouRoomShell({ track }: ThinkinBoutYouRoomShellProps) {
  const { prev, next } = getAdjacentTracks(track.slug);

  return (
    <section
      className="flex h-dvh flex-col overflow-hidden bg-black"
      aria-label={`${track.title} room experience`}
    >
      <div className="relative min-h-0 flex-1">
        <ThinkinBoutYouExperience />
      </div>

      <RoomNavigation
        prev={prev}
        next={next}
        variant="compact"
        className={cn(
          "border-orange-100/10 bg-black/80 backdrop-blur-md",
          "[--room-border:rgba(255,237,213,0.1)]",
          "[--room-surface:rgba(0,0,0,0.45)]",
          "[--room-text:rgba(255,247,237,0.95)]",
          "[--room-text-muted:rgba(255,237,213,0.55)]",
          "[--room-accent:rgb(251,146,60)]",
        )}
      />
    </section>
  );
}

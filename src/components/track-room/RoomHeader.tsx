import type { Track } from "@/data/tracks";

import { cn } from "@/lib/utils";



function formatRoomNumber(number: number) {

  return String(number).padStart(2, "0");

}



interface RoomHeaderProps {

  track: Track;

  variant?: "default" | "compact";

  className?: string;

}



export function RoomHeader({

  track,

  variant = "default",

  className,

}: RoomHeaderProps) {

  const isCompact = variant === "compact";



  return (

    <header

      className={cn(

        isCompact

          ? "relative z-10 shrink-0 border-b border-[var(--room-border)] bg-[var(--room-surface)]/80 backdrop-blur-sm"

          : "border-b border-[var(--room-border)] bg-paper-texture",

        className,

      )}

    >

      <div

        className={cn(

          "mx-auto max-w-4xl px-6",

          isCompact ? "py-4 md:py-5" : "py-12 md:py-16",

        )}

      >

        <p

          className={cn(

            "text-caption text-[var(--room-accent)]",

            isCompact ? "mb-1" : "mb-3",

          )}

        >

          Room {formatRoomNumber(track.number)}

        </p>

        <h1

          className={cn(

            "room-theme__display text-[var(--room-text)]",

            isCompact

              ? "text-xl tracking-wide md:text-2xl"

              : "text-display-sm md:text-display-md mb-3",

          )}

        >

          {track.title}

        </h1>

        <p

          className={cn(

            "italic text-[var(--room-text-muted)]",

            isCompact ? "text-sm" : "text-body-lg",

          )}

        >

          {track.roomSubtitle}

        </p>

        {track.roomTitle !== track.title && (

          <p

            className={cn(

              "text-[var(--room-text-muted)]",

              isCompact ? "mt-1 text-xs" : "mt-4 text-sm",

            )}

          >

            {track.roomTitle}

          </p>

        )}

      </div>

    </header>

  );

}


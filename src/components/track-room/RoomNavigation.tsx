import Link from "next/link";
import type { Track } from "@/data/tracks";
import { cn } from "@/lib/utils";

function formatRoomNumber(number: number) {
  return String(number).padStart(2, "0");
}

interface RoomNavigationProps {
  prev: Track | null;
  next: Track | null;
  className?: string;
  variant?: "default" | "compact";
}

function linkStyles(compact: boolean) {
  return cn(
    "group flex flex-col gap-1 rounded-sm border border-[var(--room-border)] bg-[var(--room-surface)] transition-[border-color,background-color,box-shadow]",
    compact ? "px-4 py-3" : "px-5 py-4",
    "hover:border-[var(--room-accent)]/25 hover:bg-[var(--room-accent)]/[0.03] hover:shadow-sm",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--room-accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--room-surface)]",
  );
}

export function RoomNavigation({
  prev,
  next,
  className,
  variant = "default",
}: RoomNavigationProps) {
  if (!prev && !next) return null;

  const isCompact = variant === "compact";

  return (
    <nav
      className={cn(
        "shrink-0 border-t border-[var(--room-border)]",
        isCompact
          ? "bg-[var(--room-surface)]/85 backdrop-blur-sm"
          : "bg-[var(--room-surface)]",
        className,
      )}
      aria-label="Adjacent rooms"
    >
      <div
        className={cn(
          "mx-auto grid max-w-4xl gap-3 px-6 md:grid-cols-2",
          isCompact ? "py-4 md:py-5" : "gap-4 py-10 md:py-12",
        )}
      >
        {prev ? (
          <Link href={`/tracks/${prev.slug}`} className={linkStyles(isCompact)}>
            <span className="text-caption text-[var(--room-text-muted)]">Previous Room</span>
            <span className="room-theme__display text-lg tracking-wide text-[var(--room-text)] transition-colors group-hover:text-[var(--room-accent)]">
              {formatRoomNumber(prev.number)} — {prev.title}
            </span>
            <span className="text-sm italic text-[var(--room-text-muted)]">{prev.roomSubtitle}</span>
          </Link>
        ) : (
          <div aria-hidden="true" className="hidden md:block" />
        )}

        {next ? (
          <Link
            href={`/tracks/${next.slug}`}
            className={cn(linkStyles(isCompact), "md:text-right md:items-end")}
          >
            <span className="text-caption text-[var(--room-text-muted)]">Next Room</span>
            <span className="room-theme__display text-lg tracking-wide text-[var(--room-text)] transition-colors group-hover:text-[var(--room-accent)]">
              {formatRoomNumber(next.number)} — {next.title}
            </span>
            <span className="text-sm italic text-[var(--room-text-muted)]">{next.roomSubtitle}</span>
          </Link>
        ) : (
          <Link
            href="/guestbook"
            className={cn(
              linkStyles(isCompact),
              "md:col-start-2 md:text-right md:items-end",
            )}
          >
            <span className="text-caption text-[var(--room-text-muted)]">Exit the corridor</span>
            <span className="room-theme__display text-lg tracking-wide text-[var(--room-text)] transition-colors group-hover:text-[var(--room-accent)]">
              Guestbook
            </span>
            <span className="text-sm italic text-[var(--room-text-muted)]">
              Leave a reflection before you go
            </span>
          </Link>
        )}
      </div>
    </nav>
  );
}

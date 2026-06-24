import { TrackCard } from "@/components/album-map/TrackCard";
import { tracks } from "@/data/tracks";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Album Map — No Signal Still Feeling",
  description:
    "Walk the album hallway — seventeen rooms in sequence, each a broadcast in orange.",
};

export default function AlbumMapPage() {
  return (
    <main className="bg-paper-texture">
      {/* Hallway header */}
      <header className="border-b border-ink/8">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
          <p className="text-caption mb-4 text-orange-burn">The Hallway</p>
          <h1 className="text-display-sm md:text-display-md mb-4 text-ink">
            Walk the Album
          </h1>
          <p className="text-body-lg mx-auto max-w-xl text-deep-brown/75">
            Seventeen rooms in sequence — enter any door, or follow the corridor
            from threshold to archive exit.
          </p>
          <Link
            href="/tracks/start"
            className="text-caption mt-8 inline-flex items-center gap-2 rounded-sm border border-orange-burn/30 bg-orange-burn/5 px-5 py-3 text-orange-burn transition-colors hover:border-orange-burn/50 hover:bg-orange-burn/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Begin at Room 01
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </header>

      {/* Vertical corridor */}
      <section
        className="relative mx-auto max-w-4xl px-6 py-12 md:py-16"
        aria-label="Album track rooms"
      >
        {/* Corridor walls */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-3xl -translate-x-1/2 md:block"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-ink/8 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-ink/8 to-transparent" />
        </div>

        <ol className="relative flex flex-col items-center">
          {tracks.map((track, index) => (
            <li key={track.slug} className="w-full">
              <TrackCard
                track={track}
                index={index}
                isLast={index === tracks.length - 1}
              />
            </li>
          ))}
        </ol>

        {/* End of corridor */}
        <footer className="mt-8 text-center">
          <p className="text-caption mb-4 text-ink/40">End of corridor</p>
          <Link
            href="/guestbook"
            className="text-caption inline-flex items-center gap-2 text-orange-burn/70 transition-colors hover:text-orange-burn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
          >
            Leave a note in the guestbook
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </footer>
      </section>
    </main>
  );
}

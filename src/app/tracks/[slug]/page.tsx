import { StartRoomShell } from "@/components/track-room/StartRoomShell";
import { ThinkinBoutYouRoomShell } from "@/components/track-room/ThinkinBoutYouRoomShell";
import { TrackRoom } from "@/components/track-room/TrackRoom";
import { getRoomTheme } from "@/data/roomThemes";
import { getTrackBySlug, tracks } from "@/data/tracks";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface TrackPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return tracks.map((track) => ({ slug: track.slug }));
}

export async function generateMetadata({
  params,
}: TrackPageProps): Promise<Metadata> {
  const { slug } = await params;
  const track = getTrackBySlug(slug);

  if (!track) {
    return { title: "Room Not Found — No Signal Still Feeling" };
  }

  return {
    title: `${track.title} — Room ${String(track.number).padStart(2, "0")}`,
    description: track.museumLabel,
  };
}

export default async function TrackPage({ params }: TrackPageProps) {
  const { slug } = await params;
  const track = getTrackBySlug(slug);

  if (!track) {
    notFound();
  }

  const theme = getRoomTheme(track.slug);

  return (
    <main className={theme.shell === "memory-weather" ? "h-dvh overflow-hidden" : undefined}>
      {theme.shell === "broadcast" ? (
        <StartRoomShell track={track} />
      ) : theme.shell === "memory-weather" ? (
        <ThinkinBoutYouRoomShell track={track} />
      ) : (
        <TrackRoom track={track} theme={theme} />
      )}
    </main>
  );
}

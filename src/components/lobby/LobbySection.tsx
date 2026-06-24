import Link from "next/link";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { tracks } from "@/data/tracks";
import { cn } from "@/lib/utils";

const lobbyEntries = [
  {
    href: "/themes",
    label: "Explore Themes",
    description:
      "Drift by mood and argument — love, excess, nostalgia, and the television frame.",
    accent: "text-orange-burn",
  },
  {
    href: "/objects",
    label: "View Objects",
    description:
      "Cars, pools, taxis, static — the visual vocabulary that repeats across rooms.",
    accent: "text-deep-brown",
  },
  {
    href: "/guestbook",
    label: "Guestbook",
    description:
      "Leave a note before you exit — the archive's final room awaits your signature.",
    accent: "text-dusty-pink",
  },
  {
    href: "/album-map",
    label: "Walk the Album",
    description:
      "Seventeen rooms in sequence — enter any door along the hallway corridor.",
    accent: "text-pool-blue",
  },
] as const;

const firstTrack = tracks[0];

const cardClassName = cn(
  "group flex flex-col rounded-sm border border-ink/10 bg-paper p-6 transition-all",
  "hover:-translate-y-0.5 hover:border-orange-burn/25 hover:shadow-[0_12px_32px_rgba(26,26,26,0.08)]",
  "focus-within:ring-2 focus-within:ring-orange-burn/40 focus-within:ring-offset-2 focus-within:ring-offset-paper-texture",
);

export function LobbySection() {
  return (
    <section
      id="lobby"
      className="scroll-mt-24 border-t border-ink/8 bg-paper-texture"
      aria-labelledby="lobby-heading"
    >
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <ScrollReveal>
          <p className="text-caption mb-4 text-orange-burn">The Lobby</p>
          <h2
            id="lobby-heading"
            className="font-display mb-4 text-2xl tracking-wide text-ink md:text-3xl"
          >
            Choose how to wander
          </h2>
          <p className="text-body-lg mb-12 max-w-2xl text-deep-brown/80">
            Before you tune in room by room, linger here — browse by theme,
            trace recurring objects, or study the full hallway map.
          </p>
        </ScrollReveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {lobbyEntries.map((entry, index) => (
            <li key={entry.href}>
              <ScrollReveal delay={0.05 * (index + 1)}>
                <Link href={entry.href} className={cardClassName}>
                  <span
                    className={cn("text-caption mb-3", entry.accent)}
                  >
                    {entry.label}
                  </span>
                  <p className="text-body-lg leading-relaxed text-deep-brown/75 transition-colors group-hover:text-deep-brown">
                    {entry.description}
                  </p>
                </Link>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        <ScrollReveal delay={0.3}>
          <div className="mt-14 flex flex-col items-center gap-4 border-t border-ink/8 pt-12 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-body-lg text-deep-brown/70">
              Ready to skip the lobby and enter the broadcast?
            </p>
            <Link
              href={`/tracks/${firstTrack.slug}`}
              className={cn(
                "text-caption shrink-0 rounded-sm border border-orange-burn/40 bg-orange-burn/10 px-6 py-3 text-orange-burn transition-colors",
                "hover:border-orange-burn/60 hover:bg-orange-burn/15 hover:text-orange-burn",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-texture",
              )}
            >
              Walk Through — Room {String(firstTrack.number).padStart(2, "0")}
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

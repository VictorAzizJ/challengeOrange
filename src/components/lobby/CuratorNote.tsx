import { ScrollReveal } from "@/components/layout/ScrollReveal";

const CURATOR_NOTE = `This exhibition treats Channel Orange as a set of rooms: hotel rooms, childhood rooms, backseats, strip clubs, mansions, pyramids, confession booths, television screens. It is an album about what people want, what they buy to hide wanting, and what still hurts after the lights come on.

No Signal Still Feeling frames the album as a broadcast — not a playlist to shuffle, but a signal you tune into. Static at the threshold. Interludes as commercial breaks. Confessionals in the back of a cab. The orange glow of a screen in a dark room. You enter through noise; you leave through voicemail.

Walk the album sequentially or drift by theme and object. Each track is a room with its own weather. Luxury does not save anyone here — it only decorates the loneliness. Desire arrives from a distance. Memory returns like weather. The feeling persists even when the signal cuts.`;

export function CuratorNote() {
  return (
    <section
      id="curators-note"
      className="scroll-mt-24 border-t border-ink/8 bg-paper-texture"
      aria-labelledby="curators-note-heading"
    >
      <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <ScrollReveal>
          <p className="text-caption mb-4 text-orange-burn">Curator&apos;s Note</p>
          <h2
            id="curators-note-heading"
            className="font-display mb-10 text-2xl tracking-wide text-ink md:text-3xl"
          >
            On walking through a broadcast
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="border-l-2 border-orange-burn/40 pl-8 md:pl-10">
            {CURATOR_NOTE.split("\n\n").map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-body-lg mb-6 last:mb-0 leading-relaxed text-deep-brown/90"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

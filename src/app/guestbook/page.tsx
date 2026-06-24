import { GuestbookExperience } from "@/components/guestbook/GuestbookExperience";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guestbook — No Signal Still Feeling",
  description:
    "Leave a reflection on the exhibition archive wall — what stayed with you after the broadcast.",
};

export default function GuestbookPage() {
  return (
    <main className="bg-paper-texture">
      <header className="border-b border-ink/8 bg-paper">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <p className="text-caption mb-4 text-orange-burn">Archive Exit</p>
          <h1 className="text-display-sm md:text-display-md mb-4 text-ink">
            Guestbook
          </h1>
          <p className="text-body-lg max-w-2xl text-deep-brown/80">
            What remains after the album ends? Leave a note about the room, the
            color, or the feeling that stayed with you. No full lyrics — just
            what the broadcast left behind.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-16 md:py-20">
        <GuestbookExperience />
      </div>
    </main>
  );
}

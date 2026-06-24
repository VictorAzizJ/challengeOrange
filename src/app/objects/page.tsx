import Link from "next/link";
import { objects } from "@/data/objects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Objects — No Signal Still Feeling",
  description:
    "An archive of recurring visual objects across the Channel Orange exhibition.",
};

export default function ObjectsPage() {
  return (
    <main className="bg-paper-texture">
      <header className="border-b border-ink/8 bg-paper">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-caption mb-4 text-orange-burn">Object Archive</p>
          <h1 className="text-display-sm md:text-display-md mb-4 text-ink">
            Recurring Objects
          </h1>
          <p className="text-body-lg max-w-2xl text-deep-brown/80">
            Cars, pools, taxis, pyramids, static — the visual vocabulary that
            repeats across rooms. Each object links back to tracks and themes.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {objects.map((object) => (
            <li
              key={object.id}
              className="flex flex-col rounded-sm border border-ink/10 bg-paper p-5 transition-transform hover:-translate-y-0.5 hover:border-orange-burn/20 hover:shadow-[0_8px_24px_rgba(26,26,26,0.06)]"
            >
              <div className="mb-4 flex gap-1.5">
                {object.colorMood.map((color) => (
                  <span
                    key={color}
                    className="h-8 flex-1 rounded-sm border border-ink/8"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="text-caption mb-2 text-orange-burn">Object</p>
              <h2 className="font-display mb-3 text-xl tracking-wide text-ink">
                {object.name}
              </h2>
              <p className="mb-6 flex-1 text-sm leading-relaxed text-deep-brown/80">
                {object.description}
              </p>

              <div className="space-y-3 border-t border-ink/6 pt-4">
                <div>
                  <p className="text-caption mb-2 text-ink/40">In rooms</p>
                  <div className="flex flex-wrap gap-1.5">
                    {object.trackSlugs.map((slug) => (
                      <Link
                        key={slug}
                        href={`/tracks/${slug}`}
                        className="text-caption rounded-sm border border-ink/10 px-2 py-1 text-ink/65 transition-colors hover:border-orange-burn/25 hover:text-orange-burn"
                      >
                        {slug.replace(/-/g, " ")}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

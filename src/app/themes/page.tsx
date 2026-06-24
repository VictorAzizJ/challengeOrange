import Link from "next/link";
import { themes } from "@/data/themes";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Themes — No Signal Still Feeling",
  description: "Exhibition essays on desire, distance, luxury, and broadcast.",
};

export default function ThemesPage() {
  return (
    <main className="bg-paper">
      <header className="border-b border-ink/8">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <p className="text-caption mb-4 text-orange-burn">By Theme</p>
          <h1 className="text-display-sm md:text-display-md mb-4 text-ink">
            Exhibition Essays
          </h1>
          <p className="text-body-lg text-deep-brown/80">
            Drift through the album by mood and argument — love, excess,
            nostalgia, sexuality, class, and the television frame.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-4xl space-y-0 px-6 py-12 md:py-16">
        {themes.map((theme, index) => (
          <article
            key={theme.id}
            className="border-b border-ink/8 py-12 first:pt-0 last:border-b-0"
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {theme.colorMood.map((color) => (
                <span
                  key={color}
                  className="h-3 w-3 rounded-full border border-ink/10"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="text-caption mb-2 text-orange-burn">
              Theme {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="font-display mb-2 text-2xl tracking-wide text-ink md:text-3xl">
              {theme.title}
            </h2>
            <p className="mb-6 text-sm italic text-ink/50">{theme.subtitle}</p>
            <p className="text-body-lg mb-8 text-deep-brown/85">
              {theme.description}
            </p>

            <div className="mb-8 border-l-2 border-orange-burn/30 pl-6 md:pl-8">
              {theme.essay.split("\n\n").map((paragraph) => (
                <p
                  key={paragraph.slice(0, 48)}
                  className="mb-4 text-base leading-relaxed text-deep-brown/90 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div>
              <p className="text-caption mb-3 text-ink/40">Related rooms</p>
              <ul className="flex flex-wrap gap-2">
                {theme.trackSlugs.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={`/tracks/${slug}`}
                      className="text-caption rounded-sm border border-ink/12 px-3 py-1.5 text-ink/70 transition-colors hover:border-orange-burn/30 hover:text-orange-burn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50"
                    >
                      {slug.replace(/-/g, " ")}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

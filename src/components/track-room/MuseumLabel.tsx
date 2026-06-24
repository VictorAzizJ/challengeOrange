import { cn } from "@/lib/utils";

interface MuseumLabelProps {
  label: string;
  variant?: "default" | "embedded";
}

export function MuseumLabel({ label, variant = "default" }: MuseumLabelProps) {
  const isEmbedded = variant === "embedded";

  return (
    <aside
      className={cn(!isEmbedded && "border-y border-ink/6 bg-paper")}
      aria-labelledby="museum-label-heading"
    >
      <div
        className={cn(
          !isEmbedded && "mx-auto max-w-4xl px-6 py-10 md:py-12",
        )}
      >
        <p
          id="museum-label-heading"
          className="text-caption mb-4 text-ink/40"
        >
          Museum Label
        </p>
        <blockquote
          className={cn(
            "border-l-2 border-orange-burn/35",
            isEmbedded ? "pl-5" : "pl-6 md:pl-8",
          )}
        >
          <p
            className={cn(
              "font-display leading-snug tracking-wide text-deep-brown",
              isEmbedded ? "text-lg md:text-xl" : "text-xl md:text-2xl",
            )}
          >
            {label}
          </p>
        </blockquote>
      </div>
    </aside>
  );
}

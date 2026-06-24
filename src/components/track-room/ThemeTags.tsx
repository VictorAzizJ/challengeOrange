import { themeById } from "@/data/themes";
import { cn } from "@/lib/utils";

interface ThemeTagsProps {
  themeIds: string[];
  className?: string;
  variant?: "default" | "embedded";
}

export function ThemeTags({
  themeIds,
  className,
  variant = "default",
}: ThemeTagsProps) {
  if (themeIds.length === 0) return null;

  const isEmbedded = variant === "embedded";

  return (
    <section
      className={cn(!isEmbedded && "mx-auto max-w-4xl px-6", className)}
      aria-labelledby="theme-tags-heading"
    >
      <p id="theme-tags-heading" className="text-caption mb-4 text-ink/40">
        Themes
      </p>
      <ul className="flex flex-wrap gap-2">
        {themeIds.map((id) => {
          const theme = themeById[id];
          const label = theme?.title ?? id.replace(/-/g, " ");

          return (
            <li key={id}>
              <span
                className="inline-flex items-center rounded-sm border border-ink/8 bg-paper px-3 py-1.5 text-xs tracking-wide text-deep-brown/80"
                title={theme?.subtitle}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

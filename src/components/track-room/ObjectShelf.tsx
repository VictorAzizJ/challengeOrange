import { objectById } from "@/data/objects";
import { cn } from "@/lib/utils";

interface ObjectShelfProps {
  objectIds: string[];
  className?: string;
  variant?: "default" | "compact";
}

function ObjectIcon({ slug }: { slug: string }) {
  const paths: Record<string, string> = {
    television: "M3 5h10v6H3V5zm12 2h2v4h-2V7z",
    static: "M2 4h12v1H2V4zm0 3h8v1H2V7zm0 3h10v1H2v-1z",
    "remote-control": "M6 2h4v12H6V2zm1 10h2v1H7v-1z",
    tornado: "M8 2C5 6 11 6 8 10c-3 4 3 4 0 8",
    default: "M4 4h8v8H4V4z",
  };

  const d = paths[slug] ?? paths.default;

  return (
    <svg
      className="h-5 w-5 text-orange-burn/70"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ObjectShelf({
  objectIds,
  className,
  variant = "default",
}: ObjectShelfProps) {
  if (objectIds.length === 0) return null;

  const isCompact = variant === "compact";

  return (
    <section
      className={cn(!isCompact && "mx-auto max-w-4xl px-6", className)}
      aria-labelledby="object-shelf-heading"
    >
      <p id="object-shelf-heading" className="text-caption mb-4 text-ink/40">
        Objects in the Room
      </p>
      <ul
        className={cn(
          "grid gap-4",
          isCompact ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {objectIds.map((id) => {
          const object = objectById[id];
          const name = object?.name ?? id.replace(/-/g, " ");
          const description =
            object?.description ??
            "An object archived in this room — details forthcoming.";

          return (
            <li
              key={id}
              className="group flex flex-col rounded-sm border border-ink/8 bg-paper p-4 shadow-sm transition-[border-color,box-shadow] hover:border-orange-burn/20 hover:shadow-[0_8px_24px_-12px_rgba(194,89,10,0.15)]"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-ink/6 bg-paper-texture">
                  <ObjectIcon slug={object?.slug ?? id} />
                </div>
                {object?.colorMood && (
                  <div className="flex shrink-0 gap-0.5" aria-hidden="true">
                    {object.colorMood.slice(0, 3).map((color) => (
                      <span
                        key={color}
                        className="h-6 w-2 rounded-sm border border-ink/5"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <h3 className="mb-1.5 text-sm font-medium tracking-wide text-ink">
                {name}
              </h3>
              <p className="text-sm leading-relaxed text-deep-brown/65">
                {description}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

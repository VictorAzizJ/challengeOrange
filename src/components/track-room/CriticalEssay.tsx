"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface CriticalEssayProps {
  title: string;
  essay: string;
  variant?: "default" | "collapsible";
}

export function CriticalEssay({
  title,
  essay,
  variant = "default",
}: CriticalEssayProps) {
  const [expanded, setExpanded] = useState(false);
  const paragraphs = essay.split("\n\n").filter(Boolean);
  const isCollapsible = variant === "collapsible";

  return (
    <section
      className={cn(
        !isCollapsible && "border-t border-ink/8 bg-paper-texture",
      )}
      aria-labelledby="critical-essay-heading"
    >
      <div
        className={cn(!isCollapsible && "mx-auto max-w-3xl px-6 py-16 md:py-20")}
      >
        <p className="text-caption mb-4 text-orange-burn">Critical Essay</p>
        <h2
          id="critical-essay-heading"
          className={cn(
            "font-display tracking-wide text-ink",
            isCollapsible
              ? "mb-4 text-xl md:text-2xl"
              : "mb-10 text-2xl md:text-3xl",
          )}
        >
          On {title}
        </h2>

        {isCollapsible && !expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="rounded-sm border border-ink/10 bg-paper px-4 py-2.5 text-sm text-deep-brown/80 transition-[border-color,background-color] hover:border-orange-burn/25 hover:bg-orange-burn/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50"
          >
            Read more
          </button>
        ) : (
          <div
            className={cn(
              "border-l-2 border-orange-burn/30",
              isCollapsible ? "pl-5 md:pl-6" : "pl-8 md:pl-10",
            )}
          >
            {paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 48)}
                className="text-body-lg mb-6 last:mb-0 leading-relaxed text-deep-brown/90"
              >
                {paragraph}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

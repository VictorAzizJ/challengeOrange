import type { ReactNode } from "react";
import {
  getRoomTheme,
  roomThemeToCssVars,
  type RoomTheme,
} from "@/data/roomThemes";
import { cn } from "@/lib/utils";

interface RoomThemeShellProps {
  slug: string;
  theme?: RoomTheme;
  children: ReactNode;
  className?: string;
}

export function RoomThemeShell({
  slug,
  theme: themeOverride,
  children,
  className,
}: RoomThemeShellProps) {
  const theme = themeOverride ?? getRoomTheme(slug);

  return (
    <article
      className={cn(
        "room-theme room-theme__chrome",
        `room-theme--${slug}`,
        `room-texture--${theme.texture}`,
        `room-animation--${theme.animation}`,
        `room-border--${theme.borderStyle}`,
        theme.chrome?.surface,
        className,
      )}
      style={roomThemeToCssVars(theme)}
      data-room-slug={slug}
      data-room-shell={theme.shell}
    >
      {children}
    </article>
  );
}

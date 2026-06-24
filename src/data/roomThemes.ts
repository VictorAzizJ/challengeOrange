import { tracks } from "./tracks";

/** How the room shell is composed at the route level. */
export type RoomShell = "default" | "broadcast" | "memory-weather";

/** Background texture treatment applied via CSS utility classes. */
export type RoomTextureStyle =
  | "paper"
  | "grain-light"
  | "grain-heavy"
  | "scanlines"
  | "none";

/** Motion character for mood plates and ambient overlays. */
export type RoomAnimationStyle =
  | "museum-default"
  | "glitch"
  | "float"
  | "static"
  | "pulse"
  | "drift"
  | "none";

/** Container and chrome border personality. */
export type RoomBorderStyle =
  | "museum"
  | "pixel"
  | "soft-blur"
  | "neon"
  | "minimal";

export interface RoomThemeColors {
  surface: string;
  text: string;
  textMuted: string;
  accent: string;
  border: string;
}

export interface RoomThemeTypography {
  /** Tailwind font-family utility or CSS variable reference. */
  display: string;
  body: string;
}

export interface RoomThemeChrome {
  surface?: string;
  header?: string;
  nav?: string;
  drawerTrigger?: string;
  drawerPanel?: string;
  interactionHint?: string;
}

export interface RoomTheme {
  slug: string;
  shell: RoomShell;
  typography: RoomThemeTypography;
  colors: RoomThemeColors;
  texture: RoomTextureStyle;
  /** 0–1 multiplier on the default grain opacity. */
  grainIntensity: number;
  animation: RoomAnimationStyle;
  borderStyle: RoomBorderStyle;
  chrome?: RoomThemeChrome;
}

const MUSEUM_COLORS: RoomThemeColors = {
  surface: "#faf7f2",
  text: "#1a1a1a",
  textMuted: "rgba(26, 26, 26, 0.45)",
  accent: "#c2590a",
  border: "rgba(26, 26, 26, 0.08)",
};

const MUSEUM_TYPOGRAPHY: RoomThemeTypography = {
  display: "var(--font-display)",
  body: "var(--font-body)",
};

export const DEFAULT_ROOM_THEME: RoomTheme = {
  slug: "default",
  shell: "default",
  typography: MUSEUM_TYPOGRAPHY,
  colors: MUSEUM_COLORS,
  texture: "paper",
  grainIntensity: 1,
  animation: "museum-default",
  borderStyle: "museum",
};

type RoomThemeOverrides = Partial<Omit<RoomTheme, "slug" | "typography" | "colors">> & {
  typography?: Partial<RoomThemeTypography>;
  colors?: Partial<RoomThemeColors>;
};

function theme(slug: string, overrides: RoomThemeOverrides = {}): RoomTheme {
  return {
    ...DEFAULT_ROOM_THEME,
    slug,
    ...overrides,
    typography: { ...DEFAULT_ROOM_THEME.typography, ...overrides.typography },
    colors: { ...DEFAULT_ROOM_THEME.colors, ...overrides.colors },
    chrome: overrides.chrome,
  };
}

const PS1_CHROME: RoomThemeChrome = {
  surface: "bg-[var(--ps1-bg-deep)] text-white",
  drawerTrigger:
    "border-white/10 bg-[var(--ps1-bg-deep)]/90 text-white hover:border-orange-sunset/40 hover:bg-[var(--ps1-bg-mid)]/90 focus-visible:ring-offset-[var(--ps1-bg-deep)]",
  nav: "border-white/10 bg-[var(--ps1-bg-deep)]/80 text-white backdrop-blur-sm [&_a]:border-white/15 [&_a]:bg-[var(--ps1-bg-mid)]/40 [&_a]:text-white [&_a:hover]:border-orange-sunset/40 [&_a:hover]:bg-orange-burn/10 [&_span]:text-white/50",
};

export const roomThemes: Record<string, RoomTheme> = {
  start: theme("start", {
    shell: "broadcast",
    typography: {
      display: "var(--font-ps1-pixel)",
      body: "var(--font-ps1-mono)",
    },
    colors: {
      surface: "#0a0a12",
      text: "#f5f5f5",
      textMuted: "rgba(255, 255, 255, 0.5)",
      accent: "#e8782a",
      border: "rgba(255, 255, 255, 0.1)",
    },
    texture: "scanlines",
    grainIntensity: 0.6,
    animation: "glitch",
    borderStyle: "pixel",
    chrome: PS1_CHROME,
  }),

  "thinkin-bout-you": theme("thinkin-bout-you", {
    shell: "memory-weather",
    colors: {
      surface: "#f0f4f8",
      text: "#1a1a1a",
      textMuted: "rgba(26, 26, 26, 0.5)",
      accent: "#7bb8c9",
      border: "rgba(123, 184, 201, 0.2)",
    },
    texture: "grain-light",
    grainIntensity: 0.5,
    animation: "float",
    borderStyle: "soft-blur",
    chrome: {
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/70 backdrop-blur-md",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/80 backdrop-blur-sm",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 hover:border-[var(--room-accent)]/30",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  fertilizer: theme("fertilizer", {
    colors: {
      accent: "#e84530",
      border: "rgba(232, 69, 48, 0.15)",
    },
    texture: "grain-light",
    animation: "pulse",
    borderStyle: "neon",
  }),

  "sierra-leone": theme("sierra-leone", {
    colors: {
      surface: "#f8f2ea",
      accent: "#c2590a",
      border: "rgba(61, 43, 31, 0.12)",
    },
    texture: "grain-light",
    animation: "drift",
    borderStyle: "soft-blur",
  }),

  "sweet-life": theme("sweet-life", {
    colors: {
      surface: "#eef6f8",
      text: "#1a1a1a",
      textMuted: "rgba(26, 26, 26, 0.5)",
      accent: "#7bb8c9",
      border: "rgba(123, 184, 201, 0.18)",
    },
    texture: "grain-light",
    animation: "float",
    borderStyle: "soft-blur",
  }),

  "not-just-money": theme("not-just-money", {
    colors: {
      surface: "#faf7f2",
      accent: "#3d2b1f",
      border: "rgba(61, 43, 31, 0.1)",
    },
    texture: "paper",
    animation: "museum-default",
    borderStyle: "museum",
  }),

  "super-rich-kids": theme("super-rich-kids", {
    colors: {
      surface: "#f9f5ec",
      accent: "#e8782a",
      border: "rgba(245, 230, 200, 0.4)",
    },
    texture: "paper",
    animation: "museum-default",
    borderStyle: "museum",
  }),

  "pilot-jones": theme("pilot-jones", {
    colors: {
      surface: "#e8eef0",
      text: "#1a1a1a",
      accent: "#7bb8c9",
      border: "rgba(61, 43, 31, 0.12)",
    },
    texture: "grain-light",
    animation: "drift",
    borderStyle: "soft-blur",
  }),

  "crack-rock": theme("crack-rock", {
    colors: {
      surface: "#141210",
      text: "#f5f5f5",
      textMuted: "rgba(245, 245, 245, 0.55)",
      accent: "#e84530",
      border: "rgba(232, 69, 48, 0.2)",
    },
    texture: "grain-heavy",
    grainIntensity: 1.4,
    animation: "glitch",
    borderStyle: "museum",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/85 backdrop-blur-sm",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/90 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/40 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  pyramids: theme("pyramids", {
    colors: {
      surface: "#1a1410",
      text: "#f5e6c8",
      textMuted: "rgba(245, 230, 200, 0.55)",
      accent: "#e84530",
      border: "rgba(232, 69, 48, 0.25)",
    },
    texture: "grain-heavy",
    grainIntensity: 1.2,
    animation: "pulse",
    borderStyle: "neon",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/85 backdrop-blur-sm",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/90 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/40 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  lost: theme("lost", {
    colors: {
      surface: "#f5f0e8",
      accent: "#c2590a",
      border: "rgba(61, 43, 31, 0.12)",
    },
    texture: "grain-light",
    animation: "drift",
    borderStyle: "soft-blur",
  }),

  white: theme("white", {
    colors: {
      surface: "#fafafa",
      text: "#3d3d3d",
      textMuted: "rgba(61, 61, 61, 0.4)",
      accent: "#b8b5b0",
      border: "rgba(184, 181, 176, 0.2)",
    },
    texture: "none",
    grainIntensity: 0,
    animation: "static",
    borderStyle: "minimal",
    chrome: {
      header: "border-transparent bg-transparent",
      nav: "border-transparent bg-transparent",
    },
  }),

  monks: theme("monks", {
    colors: {
      surface: "#1a1010",
      text: "#f5e6c8",
      textMuted: "rgba(245, 230, 200, 0.55)",
      accent: "#e84530",
      border: "rgba(232, 69, 48, 0.2)",
    },
    texture: "grain-heavy",
    grainIntensity: 1.3,
    animation: "pulse",
    borderStyle: "neon",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/85 backdrop-blur-sm",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/90 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/40 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  "bad-religion": theme("bad-religion", {
    colors: {
      surface: "#121820",
      text: "#e8eef2",
      textMuted: "rgba(232, 238, 242, 0.5)",
      accent: "#7bb8c9",
      border: "rgba(123, 184, 201, 0.15)",
    },
    texture: "grain-light",
    grainIntensity: 0.8,
    animation: "museum-default",
    borderStyle: "soft-blur",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/80 backdrop-blur-md",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/85 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/30 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  "pink-matter": theme("pink-matter", {
    colors: {
      surface: "#1a1520",
      text: "#f0e8ec",
      textMuted: "rgba(212, 165, 165, 0.6)",
      accent: "#d4a5a5",
      border: "rgba(212, 165, 165, 0.15)",
    },
    texture: "grain-light",
    animation: "float",
    borderStyle: "soft-blur",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/80 backdrop-blur-md",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/85 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/30 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),

  "forrest-gump": theme("forrest-gump", {
    colors: {
      surface: "#eef6f0",
      text: "#1a1a1a",
      accent: "#7bb8c9",
      border: "rgba(123, 184, 201, 0.15)",
    },
    texture: "grain-light",
    grainIntensity: 0.6,
    animation: "float",
    borderStyle: "soft-blur",
  }),

  end: theme("end", {
    colors: {
      surface: "#2a2218",
      text: "#f5e6c8",
      textMuted: "rgba(245, 230, 200, 0.5)",
      accent: "#c2590a",
      border: "rgba(194, 89, 10, 0.2)",
    },
    texture: "grain-light",
    grainIntensity: 0.9,
    animation: "museum-default",
    borderStyle: "museum",
    chrome: {
      surface: "bg-[var(--room-surface)] text-[var(--room-text)]",
      header:
        "border-[var(--room-border)] bg-[var(--room-surface)]/85 backdrop-blur-sm",
      nav: "border-[var(--room-border)] bg-[var(--room-surface)]/90 [&_a]:border-[var(--room-border)] [&_a]:bg-white/5 [&_a]:text-[var(--room-text)] [&_span]:text-[var(--room-text-muted)]",
      drawerTrigger:
        "border-[var(--room-border)] bg-[var(--room-surface)]/90 text-[var(--room-text)] hover:border-[var(--room-accent)]/40 [&_span]:text-[var(--room-text-muted)]",
      drawerPanel:
        "border-[var(--room-border)] bg-[var(--room-surface)] text-[var(--room-text)]",
      interactionHint: "text-[var(--room-text-muted)]",
    },
  }),
};

export const roomThemeBySlug = roomThemes;

/** CSS custom properties derived from a room theme for inline style application. */
export function roomThemeToCssVars(
  themeConfig: RoomTheme,
): Record<string, string> {
  return {
    "--room-surface": themeConfig.colors.surface,
    "--room-text": themeConfig.colors.text,
    "--room-text-muted": themeConfig.colors.textMuted,
    "--room-accent": themeConfig.colors.accent,
    "--room-border": themeConfig.colors.border,
    "--room-grain-opacity": String(0.045 * themeConfig.grainIntensity),
    "--room-font-display": themeConfig.typography.display,
    "--room-font-body": themeConfig.typography.body,
  };
}

export function getRoomTheme(slug: string): RoomTheme {
  return roomThemes[slug] ?? { ...DEFAULT_ROOM_THEME, slug };
}

/** Ensures every track slug has an entry — falls back to default museum theme. */
export function ensureAllRoomThemes(): void {
  for (const track of tracks) {
    if (!roomThemes[track.slug]) {
      roomThemes[track.slug] = { ...DEFAULT_ROOM_THEME, slug: track.slug };
    }
  }
}

ensureAllRoomThemes();

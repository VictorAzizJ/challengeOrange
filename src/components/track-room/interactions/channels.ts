export interface ChannelPreset {
  id: number;
  label: string;
  name: string;
  colorMood: string[];
  staticIntensity: number;
  glowColor: string;
  glowOpacity: number;
  atmosphereBg: string;
  description: string;
}

export const CHANNELS: ChannelPreset[] = [
  {
    id: 0,
    label: "00",
    name: "Threshold",
    colorMood: ["#b8b5b0", "#e8782a", "#1a1a1a"],
    staticIntensity: 0.9,
    glowColor: "#e8782a",
    glowOpacity: 0.55,
    atmosphereBg: "#faf7f2",
    description: "Static before the picture — orange bleeding through gray noise.",
  },
  {
    id: 1,
    label: "01",
    name: "Warm Signal",
    colorMood: ["#e8782a", "#c2590a", "#f5e6c8"],
    staticIntensity: 0.35,
    glowColor: "#c2590a",
    glowOpacity: 0.75,
    atmosphereBg: "#fdf5eb",
    description: "The broadcast locks in warm — summer orange, full glow.",
  },
  {
    id: 2,
    label: "02",
    name: "Night Static",
    colorMood: ["#1a1a1a", "#3d2b1f", "#7bb8c9"],
    staticIntensity: 0.7,
    glowColor: "#7bb8c9",
    glowOpacity: 0.25,
    atmosphereBg: "#f0eeec",
    description: "Late-night dial drift — cool undertow, heavy hiss.",
  },
  {
    id: 3,
    label: "03",
    name: "Clear Picture",
    colorMood: ["#f5e6c8", "#e8782a", "#faf7f2"],
    staticIntensity: 0.08,
    glowColor: "#f5e6c8",
    glowOpacity: 0.4,
    atmosphereBg: "#fffdf9",
    description: "Signal resolved — champagne light, picture almost still.",
  },
  {
    id: 4,
    label: "04",
    name: "Emergency",
    colorMood: ["#e84530", "#1a1a1a", "#c2590a"],
    staticIntensity: 0.6,
    glowColor: "#e84530",
    glowOpacity: 0.65,
    atmosphereBg: "#faf3f0",
    description: "Interrupt broadcast — neon red, unstable frequency.",
  },
];

export const DEFAULT_CHANNEL = CHANNELS[0];

export function getChannelById(id: number): ChannelPreset {
  return CHANNELS.find((c) => c.id === id) ?? DEFAULT_CHANNEL;
}

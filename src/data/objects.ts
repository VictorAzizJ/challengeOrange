export interface ExhibitionObject {
  id: string;
  slug: string;
  name: string;
  description: string;
  trackSlugs: string[];
  themeIds: string[];
  colorMood: string[];
}

export const objects: ExhibitionObject[] = [
  {
    id: "television",
    slug: "television",
    name: "Television",
    description:
      "A glowing rectangle at the threshold — static, channel drift, and the orange light that leaks through when the signal almost locks.",
    trackSlugs: ["start", "fertilizer", "end"],
    themeIds: ["television", "album-as-television", "nostalgia"],
    colorMood: ["#b8b5b0", "#e8782a", "#1a1a1a"],
  },
  {
    id: "static",
    slug: "static",
    name: "Static",
    description:
      "Analog noise as atmosphere — the hiss before the picture, the feeling before the name.",
    trackSlugs: ["start", "white"],
    themeIds: ["television", "orange-as-signal"],
    colorMood: ["#b8b5b0", "#faf7f2", "#e84530"],
  },
  {
    id: "remote-control",
    slug: "remote-control",
    name: "Remote Control",
    description:
      "A small object that changes the room — channel buttons as permission to alter atmosphere.",
    trackSlugs: ["start"],
    themeIds: ["television", "album-as-television"],
    colorMood: ["#1a1a1a", "#b8b5b0"],
  },
  {
    id: "orange-light",
    slug: "orange-light",
    name: "Orange Light",
    description:
      "Sunset through blinds, TV glow, hazard warmth — the exhibition's recurring weather.",
    trackSlugs: [
      "start",
      "thinkin-bout-you",
      "sweet-life",
      "super-rich-kids",
      "forrest-gump",
      "end",
    ],
    themeIds: ["orange-as-signal", "nostalgia"],
    colorMood: ["#c2590a", "#e8782a", "#f5e6c8"],
  },
  {
    id: "tornado",
    slug: "tornado",
    name: "Tornado",
    description:
      "Memory as weather system — a spiral that rearranges the bedroom without warning.",
    trackSlugs: ["thinkin-bout-you"],
    themeIds: ["love", "nostalgia", "desire-and-distance"],
    colorMood: ["#7bb8c9", "#c2590a", "#d4a5a5"],
  },
  {
    id: "bedroom-ceiling",
    slug: "bedroom-ceiling",
    name: "Bedroom Ceiling",
    description:
      "The plane you stare at when language fails — horizontal, intimate, stuck.",
    trackSlugs: ["thinkin-bout-you", "pink-matter"],
    themeIds: ["love", "loneliness"],
    colorMood: ["#faf7f2", "#d4a5a5"],
  },
  {
    id: "phone-screen",
    slug: "phone-screen",
    name: "Phone Screen",
    description:
      "A small lit surface holding unsent thoughts and interrupted contact.",
    trackSlugs: ["thinkin-bout-you", "end"],
    themeIds: ["love", "desire-and-distance"],
    colorMood: ["#7bb8c9", "#1a1a1a"],
  },
  {
    id: "faded-photograph",
    slug: "faded-photograph",
    name: "Faded Photograph",
    description:
      "Proof that someone existed in a specific light — now softened at the edges.",
    trackSlugs: ["thinkin-bout-you", "sierra-leone", "not-just-money"],
    themeIds: ["nostalgia", "love"],
    colorMood: ["#f5e6c8", "#d4a5a5"],
  },
  {
    id: "fake-ad",
    slug: "fake-ad",
    name: "Fake Advertisement",
    description:
      "Artificial sweetness packaged for interruption — commerce as comedy and rupture.",
    trackSlugs: ["fertilizer"],
    themeIds: ["excess", "television"],
    colorMood: ["#e8782a", "#f5e6c8", "#e84530"],
  },
  {
    id: "ultrasound",
    slug: "ultrasound",
    name: "Ultrasound",
    description:
      "A ghost image of future responsibility — warmth and fear in the same frame.",
    trackSlugs: ["sierra-leone"],
    themeIds: ["love", "sexuality", "nostalgia"],
    colorMood: ["#7bb8c9", "#f5e6c8"],
  },
  {
    id: "pool",
    slug: "pool",
    name: "Pool",
    description:
      "Blue geometry behind gates — leisure that reflects sky but not necessarily company.",
    trackSlugs: ["sweet-life", "super-rich-kids"],
    themeIds: ["excess", "luxury-as-loneliness", "class"],
    colorMood: ["#7bb8c9", "#f5e6c8", "#faf7f2"],
  },
  {
    id: "champagne",
    slug: "champagne",
    name: "Champagne",
    description:
      "Bubbles as punctuation — celebration that can turn into numbness by the second glass.",
    trackSlugs: ["sweet-life", "super-rich-kids"],
    themeIds: ["excess", "luxury-as-loneliness"],
    colorMood: ["#f5e6c8", "#e8782a"],
  },
  {
    id: "receipt",
    slug: "receipt",
    name: "Receipt",
    description:
      "Paper proof of transaction — what was bought, what was owed, what was valued.",
    trackSlugs: ["not-just-money", "lost"],
    themeIds: ["class", "america-in-background"],
    colorMood: ["#faf7f2", "#1a1a1a"],
  },
  {
    id: "kitchen-table",
    slug: "kitchen-table",
    name: "Kitchen Table",
    description:
      "Domestic stage for philosophy — where parents explain survival in plain language.",
    trackSlugs: ["not-just-money"],
    themeIds: ["class", "nostalgia"],
    colorMood: ["#3d2b1f", "#f5e6c8"],
  },
  {
    id: "money",
    slug: "money",
    name: "Money",
    description:
      "Not just currency — a value system, a parent tongue, a way of measuring love.",
    trackSlugs: ["not-just-money", "super-rich-kids", "lost", "pyramids"],
    themeIds: ["class", "excess"],
    colorMood: ["#f5e6c8", "#1a1a1a", "#c2590a"],
  },
  {
    id: "mansion",
    slug: "mansion",
    name: "Mansion",
    description:
      "Vertical wealth with horizontal emptiness — staircases that echo after the party.",
    trackSlugs: ["super-rich-kids"],
    themeIds: ["excess", "luxury-as-loneliness", "class", "loneliness"],
    colorMood: ["#f5e6c8", "#faf7f2", "#e8782a"],
  },
  {
    id: "prescription-bottle",
    slug: "prescription-bottle",
    name: "Prescription Bottle",
    description:
      "Medicalized calm in a designer room — numbness with a label.",
    trackSlugs: ["super-rich-kids", "pilot-jones"],
    themeIds: ["drugs", "excess", "loneliness"],
    colorMood: ["#faf7f2", "#7bb8c9"],
  },
  {
    id: "motel-carpet",
    slug: "motel-carpet",
    name: "Motel Carpet",
    description:
      "Transient ground — patterned, anonymous, the floor of almost-escape.",
    trackSlugs: ["pilot-jones", "lost"],
    themeIds: ["drugs", "desire-and-distance"],
    colorMood: ["#3d2b1f", "#b8b5b0"],
  },
  {
    id: "airplane-window",
    slug: "airplane-window",
    name: "Airplane Window",
    description:
      "Oval view of departure — altitude without arrival, clouds as false endings.",
    trackSlugs: ["pilot-jones", "lost"],
    themeIds: ["drugs", "desire-and-distance"],
    colorMood: ["#7bb8c9", "#faf7f2"],
  },
  {
    id: "pilot-goggles",
    slug: "pilot-goggles",
    name: "Pilot Goggles",
    description:
      "Vision equipment for someone who never quite lands — clarity as costume.",
    trackSlugs: ["pilot-jones"],
    themeIds: ["drugs", "loneliness"],
    colorMood: ["#7bb8c9", "#1a1a1a"],
  },
  {
    id: "cracked-pavement",
    slug: "cracked-pavement",
    name: "Cracked Pavement",
    description:
      "Civic ground broken beneath private stories — infrastructure as emotional metaphor.",
    trackSlugs: ["crack-rock"],
    themeIds: ["drugs", "america-in-background", "class"],
    colorMood: ["#3d2b1f", "#1a1a1a"],
  },
  {
    id: "emergency-lights",
    slug: "emergency-lights",
    name: "Emergency Lights",
    description:
      "Red-blue punctuation on a room about system failure and personal cost.",
    trackSlugs: ["crack-rock"],
    themeIds: ["america-in-background", "drugs"],
    colorMood: ["#e84530", "#7bb8c9"],
  },
  {
    id: "pyramid",
    slug: "pyramid",
    name: "Pyramid",
    description:
      "Ancient geometry collapsed into modern spectacle — time folding on itself.",
    trackSlugs: ["pyramids"],
    themeIds: ["excess", "sexuality", "america-in-background"],
    colorMood: ["#c2590a", "#f5e6c8", "#e84530"],
  },
  {
    id: "strip-club-neon",
    slug: "strip-club-neon",
    name: "Strip Club Neon",
    description:
      "Contemporary glow at the bottom of a historical fall — labor under light.",
    trackSlugs: ["pyramids"],
    themeIds: ["excess", "sexuality", "america-in-background"],
    colorMood: ["#e84530", "#c2590a", "#1a1a1a"],
  },
  {
    id: "passport",
    slug: "passport",
    name: "Passport",
    description:
      "Boundaries crossed and recrossed — identity as stamp collection.",
    trackSlugs: ["lost", "sierra-leone"],
    themeIds: ["class", "desire-and-distance", "america-in-background"],
    colorMood: ["#3d2b1f", "#f5e6c8"],
  },
  {
    id: "map",
    slug: "map",
    name: "Map",
    description:
      "Routes drawn with confidence that still end in disorientation.",
    trackSlugs: ["lost", "crack-rock", "super-rich-kids"],
    themeIds: ["desire-and-distance", "america-in-background"],
    colorMood: ["#f5e6c8", "#c2590a"],
  },
  {
    id: "hotel-key",
    slug: "hotel-key",
    name: "Hotel Key",
    description:
      "Temporary access to a room that never becomes home.",
    trackSlugs: ["lost", "pyramids", "pilot-jones"],
    themeIds: ["desire-and-distance", "loneliness"],
    colorMood: ["#f5e6c8", "#3d2b1f"],
  },
  {
    id: "white-room",
    slug: "white-room",
    name: "White Room",
    description:
      "Negative space between broadcasts — breath, pause, orange shadow on blank walls.",
    trackSlugs: ["white"],
    themeIds: ["television", "loneliness", "album-as-television"],
    colorMood: ["#faf7f2", "#f5e6c8"],
  },
  {
    id: "concert-lights",
    slug: "concert-lights",
    name: "Concert Lights",
    description:
      "Heat and crowd blur — devotion as spectacle, bodies moving without sound.",
    trackSlugs: ["monks"],
    themeIds: ["excess", "sexuality", "america-in-background"],
    colorMood: ["#e84530", "#c2590a", "#1a1a1a"],
  },
  {
    id: "taxi",
    slug: "taxi",
    name: "Taxi",
    description:
      "Moving confession booth — anonymous enough to speak, intimate enough to break.",
    trackSlugs: ["bad-religion"],
    themeIds: ["queer-longing", "loneliness", "love"],
    colorMood: ["#1a1a1a", "#e8782a", "#7bb8c9"],
  },
  {
    id: "prayer",
    slug: "prayer",
    name: "Prayer",
    description:
      "Language aimed upward when horizontal love cannot arrive — faith as ache.",
    trackSlugs: ["bad-religion", "monks"],
    themeIds: ["queer-longing", "sexuality"],
    colorMood: ["#3d2b1f", "#d4a5a5"],
  },
  {
    id: "stars",
    slug: "stars",
    name: "Stars",
    description:
      "Cosmic scale for bodily questions — distance measured in light-years, not miles.",
    trackSlugs: ["pink-matter"],
    themeIds: ["sexuality", "desire-and-distance"],
    colorMood: ["#1a1a1a", "#d4a5a5", "#7bb8c9"],
  },
  {
    id: "football-field",
    slug: "football-field",
    name: "Football Field",
    description:
      "Marked green distance — admiration running in open air, tenderness without irony.",
    trackSlugs: ["forrest-gump"],
    themeIds: ["queer-longing", "nostalgia", "love"],
    colorMood: ["#7bb8c9", "#c2590a", "#faf7f2"],
  },
  {
    id: "car",
    slug: "car",
    name: "Car",
    description:
      "Private capsule on public roads — night travel, voicemail, exit from the broadcast.",
    trackSlugs: ["end", "sweet-life", "lost"],
    themeIds: ["nostalgia", "desire-and-distance"],
    colorMood: ["#1a1a1a", "#c2590a", "#3d2b1f"],
  },
  {
    id: "answering-machine",
    slug: "answering-machine",
    name: "Answering Machine",
    description:
      "Archive of voices after the program ends — what remains when the signal cuts.",
    trackSlugs: ["end"],
    themeIds: ["television", "nostalgia", "album-as-television"],
    colorMood: ["#b8b5b0", "#f5e6c8"],
  },
  {
    id: "bottle",
    slug: "bottle",
    name: "Bottle",
    description:
      "Glass vessel for escape, celebration, or medication — contents change, object repeats.",
    trackSlugs: ["super-rich-kids", "pilot-jones", "monks"],
    themeIds: ["drugs", "excess"],
    colorMood: ["#7bb8c9", "#faf7f2"],
  },
  {
    id: "field",
    slug: "field",
    name: "Field",
    description:
      "Open ground for running memory — horizon as invitation, not promise.",
    trackSlugs: ["forrest-gump", "end"],
    themeIds: ["queer-longing", "nostalgia"],
    colorMood: ["#7bb8c9", "#c2590a"],
  },
  {
    id: "hotel",
    slug: "hotel",
    name: "Hotel",
    description:
      "Luxury temporariness — a room you pay to inhabit but never fully own.",
    trackSlugs: ["lost", "pyramids", "pilot-jones"],
    themeIds: ["desire-and-distance", "luxury-as-loneliness"],
    colorMood: ["#3d2b1f", "#f5e6c8"],
  },
];

export const objectBySlug = Object.fromEntries(
  objects.map((object) => [object.slug, object]),
) as Record<string, ExhibitionObject>;

export const objectById = Object.fromEntries(
  objects.map((object) => [object.id, object]),
) as Record<string, ExhibitionObject>;

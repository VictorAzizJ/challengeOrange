export interface Theme {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  essay: string;
  trackSlugs: string[];
  colorMood: string[];
}

export const themes: Theme[] = [
  {
    id: "love",
    slug: "love",
    title: "Love",
    subtitle: "Attachment at a distance",
    description:
      "Desire that arrives sideways — through memory, restraint, and the language of almost.",
    essay: `Channel Orange rarely presents love as a clean arrival. It arrives as weather: a tornado in a bedroom, a taxi confession, a field at sunset. Love here is not a resolution but a condition — something you live inside while pretending you are fine.

The album's romantic rooms share a grammar of understatement. Speakers say less than they feel because saying everything would expose too much. "Thinkin Bout You" floats between casual and catastrophic. "Bad Religion" turns unrequited longing into prayer. "Forrest Gump" finds tenderness in admiration without demand.

What ties these rooms together is distance. The beloved is often absent, unreachable, high, rich, lost, or emotionally unavailable. Love becomes a broadcast sent into static — still feeling, no guaranteed signal back.`,
    trackSlugs: [
      "thinkin-bout-you",
      "sierra-leone",
      "lost",
      "bad-religion",
      "pink-matter",
      "forrest-gump",
    ],
    colorMood: ["#d4a5a5", "#e8782a", "#7bb8c9"],
  },
  {
    id: "excess",
    slug: "excess",
    title: "Excess",
    subtitle: "More than enough, never enough",
    description:
      "Champagne, mansions, and spectacle — abundance that decorates rather than cures.",
    essay: `Excess in Channel Orange is never merely celebration. It is decoration applied to loneliness — the extra glass, the empty pool, the mansion after the party, the strip club neon that outlasts the empire.

"Super Rich Kids" and "Sweet Life" form a diptych: inherited wealth and curated paradise, both revealing emotional absence beneath beautiful surfaces. "Pyramids" collapses ancient royalty and modern exploitation into one vertical fall. Even "Monks" treats devotion as performance under floodlights.

The album asks what surplus actually buys: safety, status, distraction, or the temporary illusion that feeling can be outsourced to objects.`,
    trackSlugs: [
      "sweet-life",
      "super-rich-kids",
      "pyramids",
      "monks",
      "fertilizer",
    ],
    colorMood: ["#f5e6c8", "#e8782a", "#e84530"],
  },
  {
    id: "nostalgia",
    slug: "nostalgia",
    title: "Nostalgia",
    subtitle: "Memory as a room you re-enter",
    description:
      "Past tense made present — bedrooms, photographs, summers that never fully ended.",
    essay: `Nostalgia here is not soft focus for its own sake. It is an investigative tool — a way of asking what survived the summer, what the body still reaches for, what the voice refuses to name directly.

"Thinkin Bout You" treats memory as weather systems. "Sierra Leone" projects family futures from youthful imagination. "Forrest Gump" runs backward through innocence. "End" leaves a message on the machine after the broadcast cuts.

The album's nostalgic rooms are rarely innocent. They carry the knowledge that returning is not the same as recovering.`,
    trackSlugs: [
      "start",
      "thinkin-bout-you",
      "sierra-leone",
      "forrest-gump",
      "end",
    ],
    colorMood: ["#f5e6c8", "#c2590a", "#faf7f2"],
  },
  {
    id: "sexuality",
    slug: "sexuality",
    title: "Sexuality",
    subtitle: "Desire without permission slips",
    description:
      "Queer longing, bodily mystery, and intimacy that refuses to explain itself.",
    essay: `Channel Orange lets sexuality exist as atmosphere rather than announcement. Queer desire appears as ache, humor, prayer, memory, and tenderness — never as a single definitional statement.

"Bad Religion" holds spiritual and romantic longing in the same breath. "Pink Matter" asks where the body ends and consciousness begins. "Pyramids" links labor, spectacle, and desire across centuries. "Forrest Gump" offers sweetness without spectacle.

The exhibition treats sexuality as one thread in a larger fabric: not isolated, not sensationalized, but woven through rooms of distance, faith, flesh, and fantasy.`,
    trackSlugs: [
      "sierra-leone",
      "pyramids",
      "bad-religion",
      "pink-matter",
      "forrest-gump",
    ],
    colorMood: ["#d4a5a5", "#3d2b1f", "#7bb8c9"],
  },
  {
    id: "class",
    slug: "class",
    title: "Class",
    subtitle: "What money parents and what it cannot",
    description:
      "Suburbs, receipts, mansions, and the philosophy of survival beneath the surface.",
    essay: `"Not Just Money" interrupts the album like a documentary booth — a parent explaining value while the world outside prices everything differently. Class in Channel Orange is felt in gated silence, inherited emptiness, and the gap between comfort and care.

"Sweet Life" shows paradise as isolation. "Super Rich Kids" maps parental absence onto marble floors. "Crack Rock" refuses to treat poverty and addiction as purely personal failures. "Lost" moves through global circuits where love and smuggling blur at borders.

The album understands that desire under capitalism is never purely private. The rooms are furnished by what people can afford — and what they buy to hide what they want.`,
    trackSlugs: [
      "not-just-money",
      "sweet-life",
      "super-rich-kids",
      "crack-rock",
      "lost",
      "pyramids",
    ],
    colorMood: ["#f5e6c8", "#1a1a1a", "#c2590a"],
  },
  {
    id: "drugs",
    slug: "drugs",
    title: "Drugs",
    subtitle: "Escape routes that loop back",
    description:
      "Altered states as geography — motels, flights, and systems that fail the body.",
    essay: `Drugs in Channel Orange function as atmosphere and architecture. They are not moral set pieces but conditions — ways of leaving a room without moving, or moving without arriving.

"Pilot Jones" loops escape through airport motels and flight paths that never land. "Crack Rock" widens the lens to civic ruin and public health. "Super Rich Kids" includes prescription bottles among its objects of numbness. "Lost" treats disorientation as both romantic and economic.

The album holds personal experience and structural failure in tension, especially in its most serious rooms.`,
    trackSlugs: ["pilot-jones", "crack-rock", "super-rich-kids", "lost"],
    colorMood: ["#7bb8c9", "#b8b5b0", "#3d2b1f"],
  },
  {
    id: "television",
    slug: "television",
    title: "Television",
    subtitle: "The album as broadcast",
    description:
      "Static, channel changes, commercials, and the glow that frames the whole exhibition.",
    essay: `Channel Orange moves like television: interludes, scene changes, fake ads, confessionals, and instrumental breath between episodes. "Start" is the threshold — dial turning, signal locking, orange bleeding through static.

"Fertilizer" arrives as commercial break — artificial sweetness interrupting the narrative. The title itself suggests a color seen through a screen: warm, unreliable, always almost clear.

This exhibition treats the album as a broadcast event you tune into, not a playlist you shuffle. You enter through static. You leave through voicemail.`,
    trackSlugs: ["start", "fertilizer", "white", "end"],
    colorMood: ["#b8b5b0", "#e8782a", "#e84530"],
  },
  {
    id: "loneliness",
    slug: "loneliness",
    title: "Loneliness",
    subtitle: "Beautiful rooms, empty occupancy",
    description:
      "Isolation inside luxury, crowds, and relationships that cannot close the distance.",
    essay: `Loneliness in Channel Orange is often beautifully lit. Pool tiles, mansion staircases, hotel carpet, cab backseats — spaces that should hold company but foreground solitude.

"Sweet Life" and "Super Rich Kids" are the obvious corridors, but loneliness also lives in "Thinkin Bout You" (longing without arrival), "Pilot Jones" (attachment without stability), and "Bad Religion" (confession without witness).

The album suggests that summer light, wealth, and spectacle can amplify absence rather than cure it. The exhibition keeps the lights on so you can see the empty chairs.`,
    trackSlugs: [
      "thinkin-bout-you",
      "sweet-life",
      "super-rich-kids",
      "pilot-jones",
      "bad-religion",
      "white",
    ],
    colorMood: ["#7bb8c9", "#faf7f2", "#d4a5a5"],
  },
  {
    id: "orange-as-signal",
    slug: "orange-as-signal",
    title: "Orange as Signal",
    subtitle: "Warmth, warning, ripeness, glow",
    description:
      "The exhibition's anchor color as emotional heat, sunset, hazard, and television light.",
    essay: `Orange here is not a brand choice — it is a weather report. Burnt orange, sunset gold, neon red-orange, champagne warmth: the palette tracks emotional temperature across rooms.

Orange signals ripeness and decay simultaneously — summer at its peak, fruit about to turn. It is the color of television glow in a dark room, of hazard tape, of nostalgia for a season you cannot re-enter.

Every room in the exhibition modulates this signal. Some burn hot. Some fade to cream static. Together they argue that feeling has a hue, and on this album it is rarely neutral.`,
    trackSlugs: [
      "start",
      "thinkin-bout-you",
      "sweet-life",
      "pyramids",
      "forrest-gump",
      "end",
    ],
    colorMood: ["#c2590a", "#e8782a", "#f5e6c8", "#e84530"],
  },
  {
    id: "desire-and-distance",
    slug: "desire-and-distance",
    title: "Desire and Distance",
    subtitle: "Wanting from far away",
    description:
      "The album speaks to absences — people, places, versions of the self.",
    essay: `Distance is the default setting. Speakers address someone gone, someone unreachable, someone on another channel. Desire stretches across that gap like a signal searching for a receiver.

This theme connects the bedroom storm of "Thinkin Bout You" to the global drift of "Lost," the cab confession of "Bad Religion," and the desert collapse of "Pyramids." Wanting is rarely satisfied within the same room it begins.

The exhibition uses distance physically — long hallways, looping paths, vertical falls — so the user feels the gap the album describes.`,
    trackSlugs: [
      "thinkin-bout-you",
      "lost",
      "bad-religion",
      "pyramids",
      "pilot-jones",
    ],
    colorMood: ["#7bb8c9", "#c2590a", "#d4a5a5"],
  },
  {
    id: "luxury-as-loneliness",
    slug: "luxury-as-loneliness",
    title: "Luxury as Loneliness",
    subtitle: "Paradise with no one home",
    description:
      "Wealth and beauty as set dressing for emotional absence.",
    essay: `From gated pools to mansion staircases, the album's most luxurious rooms are also its loneliest. Comfort without care. Design without witness. Champagne that outlasts the conversation.

"Sweet Life" names the paradox directly — paradise as isolation. "Super Rich Kids" walks the morning-after hallways of inherited sadness. Even "Pyramids" links spectacle to exploitation: gold that does not protect the laboring body.

The exhibition treats luxury as material for critique and atmosphere — never as aspiration alone.`,
    trackSlugs: ["sweet-life", "super-rich-kids", "pyramids", "monks"],
    colorMood: ["#f5e6c8", "#faf7f2", "#e8782a"],
  },
  {
    id: "queer-longing",
    slug: "queer-longing",
    title: "Queer Longing Without Explanation",
    subtitle: "Ache, humor, prayer, tenderness",
    description:
      "Desire that exists without begging to be understood.",
    essay: `The album does not present queer feeling as a thesis statement. It lets longing live in taxis, fields, bedrooms, and cosmic bedrooms — intimate, oblique, sometimes funny, often devastating.

"Bad Religion" is the confessional centerpiece: spiritual ache and romantic impossibility sharing a backseat. "Forrest Gump" offers sincere admiration. "Pink Matter" dissolves binaries between body and mystery.

This exhibition follows that model: no explanatory plaques, no demand for legibility — just rooms where feeling is allowed to remain complex.`,
    trackSlugs: ["bad-religion", "forrest-gump", "pink-matter", "thinkin-bout-you"],
    colorMood: ["#d4a5a5", "#3d2b1f", "#7bb8c9"],
  },
  {
    id: "album-as-television",
    slug: "album-as-television",
    title: "The Album as Television",
    subtitle: "Channels, interludes, static, scenes",
    description:
      "Structural broadcast logic — how the tracklist behaves like programming.",
    essay: `Songs, skits, instrumentals, and fake commercials: the album's sequencing is televisual. You do not only listen — you channel-surf through moods.

"Start" and "End" frame the broadcast. "Fertilizer" is literal ad break. "White" is dead air made sacred — a blank channel between programs. "Not Just Money" plays like a documentary segment dropped into prime time.

This exhibition makes that structure spatial: you walk rooms like changing channels, remote in hand, static never fully gone.`,
    trackSlugs: ["start", "fertilizer", "not-just-money", "white", "end"],
    colorMood: ["#b8b5b0", "#e8782a", "#1a1a1a"],
  },
  {
    id: "america-in-background",
    slug: "america-in-background",
    title: "America in the Background",
    subtitle: "Systems beneath the personal",
    description:
      "Race, policing, suburbs, religion, and industry fantasy under private stories.",
    essay: `Beneath the bedroom storms and mansion mornings, Channel Orange keeps a civic ear open. Addiction is linked to abandonment in "Crack Rock." Wealth is linked to inheritance and neglect. Travel in "Lost" touches smuggling and global flow. "Pyramids" collapses histories of labor and spectacle.

The personal rooms are never purely private — they sit inside suburbs, strip clubs, housing projects, festivals, and deserts that imply a larger national weather.

The exhibition surfaces that background without flattening the intimate rooms into slogans.`,
    trackSlugs: [
      "crack-rock",
      "super-rich-kids",
      "sweet-life",
      "pyramids",
      "lost",
      "monks",
    ],
    colorMood: ["#1a1a1a", "#c2590a", "#3d2b1f"],
  },
];

export const themeBySlug = Object.fromEntries(
  themes.map((theme) => [theme.slug, theme]),
) as Record<string, Theme>;

export const themeById = Object.fromEntries(
  themes.map((theme) => [theme.id, theme]),
) as Record<string, Theme>;

export interface Track {
  number: number;
  title: string;
  slug: string;
  roomTitle: string;
  roomSubtitle: string;
  colorMood: string[];
  themes: string[];
  objects: string[];
  museumLabel: string;
  essay: string;
  interactionType: string;
  interactionHint: string;
  prevSlug: string | null;
  nextSlug: string | null;
}

const START_ESSAY = `Before the first verse, before the bedroom storm or the mansion morning, there is static. "Start" is not a song in the conventional sense — it is a threshold, a few seconds of dial-turning that asks the listener to agree to a frame: you are not entering a playlist, you are tuning into a broadcast.

The exhibition treats this moment as architectural. Every gallery has an entrance; every album has a door. Channel Orange's door happens to look like a television — orange light bleeding through gray noise, the promise of a picture not yet fully resolved. That unresolved quality is the point. The album will move like changing channels: scenes, interludes, commercials, confessionals, instrumentals, exits. "Start" is the click of the remote before the first real program begins.

Calling the album "Channel Orange" already telegraphs the metaphor. A channel is selective attention — one frequency chosen among many. Orange is the color of that selection: warm, unstable, summer-hot, hazard-adjacent, nostalgic. It is the glow of a CRT in a dark room, the last light before night, the fruit at peak ripeness about to turn. The broadcast frame suggests that feeling here will arrive in episodes, not as a single continuous mood.

There is also a social argument embedded in the static. Broadcast culture is shared culture — you tune in knowing others may be watching, or knowing you are watching alone while the world assumes you are accompanied by the screen. Channel Orange repeatedly places private ache inside public formats: radio sweetness, taxi confession, festival spectacle, documentary interruption. "Start" prepares you for that collision.

In this room, the interactive remote is not a gimmick — it is a curatorial device. Changing channels on the page mirrors the album's structural logic. Atmosphere shifts because the broadcast shifts. Static increases or decreases because signal is never guaranteed.

What remains after the static clears is commitment: the listener has agreed to enter. The exhibition asks the same. Walk through the door. Accept the orange glow. The rooms ahead — memory, wealth, ruin, prayer, desert — all assume you tuned in on purpose.

This is the album as event, not artifact. And every event needs a moment when the house lights dim and the screen wakes up. That moment is this room.`;

const THINKIN_BOUT_YOU_ESSAY = `"Thinkin Bout You" is the first emotional room after the broadcast locks in — and it immediately establishes the album's central grammar: say less than you feel, because saying everything would expose too much. The track builds a world of casual phrasing stretched over catastrophic attachment. It is a study of longing disguised as weather report, of obsession dressed in understatement.

The room's imagery is domestic and meteorological at once: a bedroom ceiling, blinds filtering orange light, a phone screen holding unsent thoughts, memory arriving like a storm system that rearranges the air without warning. That combination matters. The social world here is adolescent and early-adult intimacy — the kind where you perform cool while your internal forecast is all tornado warnings. Vulnerability is present, but routed through indirection.

Emotionally, the track occupies the space between denial and admission. The speaker circles the feeling, approaches it, retreats into joke or fragment, returns again. This is not unrestrained heartbreak — it is heartbreak learning to speak in a lower register. The exhibition's memory-cloud interaction mirrors that structure: fragments hidden inside weather, revealed only when the user disturbs the surface. You do not receive the whole story at once because the room itself refuses wholeness.

Socially, the track also encodes distance as default setting — a pattern that will repeat across Channel Orange. The beloved is implied, absent, possibly unreachable. Longing becomes a place you keep returning to, not a problem you solve. That recursive motion connects this room to later corridors: taxis, deserts, mansions, fields. But here it is smallest in scale and therefore most piercing — two people reduced to a ceiling and a storm.

The color mood — burnt orange against storm blue — is the album's emotional climate in miniature: warm surface, cold undertow. The museum label calls it memory as weather; the essay should add that weather is also strategy. If the feeling is atmospheric, you can pretend you did not choose it. It simply happened to you.

In the larger exhibition arc, "Thinkin Bout You" teaches the visitor how to read the rooms ahead: look for what is withheld, what hides inside spectacle, what the pretty surface protects. Luxury, faith, civic ruin, and cosmic bedroom all inherit this first lesson in restraint.

This is not a room about resolution. It is a room about return — the mind circling back, the cloud reforming after you disturb it, the broadcast continuing with feeling intact and signal still unstable.`;

function placeholderEssay(
  title: string,
  emotionalWorld: string,
  socialWorld: string,
  albumFit: string,
): string {
  return `[Placeholder essay — ${title}]

This room examines ${emotionalWorld}. The track builds atmosphere through objects and spaces that feel specific enough to enter but abstract enough to interpret — a deliberate choice in an exhibition that avoids reproducing copyrighted material directly.

Socially, the room engages ${socialWorld}. Channel Orange rarely treats private feeling as isolated from structure; even intimate rooms sit inside larger weather systems of class, race, media, geography, and desire.

Curatorially, this essay will expand to 300–600 words with closer listening, visual references from the mood plate, and cross-links to themes and objects elsewhere in the exhibition. For now, it marks the room's place in the album walk-through and names the critical questions the final text must answer: What does this track want? What does it refuse? What does it leave burning after the listener leaves?

${albumFit}`;
}

export const tracks: Track[] = [
  {
    number: 1,
    title: "Start",
    slug: "start",
    roomTitle: "The Threshold",
    roomSubtitle: "Entering the broadcast.",
    colorMood: ["#b8b5b0", "#e8782a", "#e84530", "#1a1a1a"],
    themes: ["television", "nostalgia", "album-as-television", "orange-as-signal"],
    objects: ["television", "static", "remote-control", "orange-light"],
    museumLabel:
      "A threshold. The dial turns, the signal locks in, and the broadcast begins.",
    essay: START_ESSAY,
    interactionType: "channel-switch",
    interactionHint:
      "Use the remote to change channels — each button shifts the room's atmosphere.",
    prevSlug: null,
    nextSlug: "thinkin-bout-you",
  },
  {
    number: 2,
    title: "Thinkin Bout You",
    slug: "thinkin-bout-you",
    roomTitle: "Memory as Weather",
    roomSubtitle: "Memory as a place you keep returning to.",
    colorMood: ["#c2590a", "#7bb8c9", "#faf7f2", "#d4a5a5"],
    themes: ["love", "nostalgia", "loneliness", "desire-and-distance"],
    objects: [
      "tornado",
      "bedroom-ceiling",
      "phone-screen",
      "faded-photograph",
      "orange-light",
    ],
    museumLabel:
      "A study of longing disguised as casual memory. The song floats between understatement and obsession, where the speaker says less than they feel because saying everything would expose too much.",
    essay: THINKIN_BOUT_YOU_ESSAY,
    interactionType: "memory-cloud",
    interactionHint:
      "Move through the cloud — hidden memory fragments appear and drift as you explore.",
    prevSlug: "start",
    nextSlug: "fertilizer",
  },
  {
    number: 3,
    title: "Fertilizer",
    slug: "fertilizer",
    roomTitle: "Commercial Break",
    roomSubtitle: "Artificial sweetness, interruption, radio static.",
    colorMood: ["#e8782a", "#f5e6c8", "#e84530"],
    themes: ["excess", "television", "album-as-television"],
    objects: ["fake-ad", "television", "orange-light"],
    museumLabel:
      "A deliberate interruption — sweetness as packaging, comedy as rupture, the album changing channels mid-broadcast.",
    essay: placeholderEssay(
      "Fertilizer",
      "a brief commercial universe where sincerity is sold in jingle form",
      "media interruption as a social condition — how culture inserts selling between feeling",
      "As an interlude, it reinforces the album's televisual sequencing and prepares the listener for the dreamlike family projection of Sierra Leone.",
    ),
    interactionType: "fake-ad",
    interactionHint:
      "Sit through the broadcast break — the fake ad plays before the hallway continues.",
    prevSlug: "thinkin-bout-you",
    nextSlug: "sierra-leone",
  },
  {
    number: 4,
    title: "Sierra Leone",
    slug: "sierra-leone",
    roomTitle: "Dream Projection",
    roomSubtitle: "Youth, sex, parenthood, and imagined futures.",
    colorMood: ["#c2590a", "#f5e6c8", "#3d2b1f", "#7bb8c9"],
    themes: ["love", "sexuality", "nostalgia", "class"],
    objects: ["ultrasound", "faded-photograph", "passport", "orange-light"],
    museumLabel:
      "Warm night thinking — desire and responsibility projected forward until imagination becomes its own room.",
    essay: placeholderEssay(
      "Sierra Leone",
      "a dreamlike corridor where youthful desire meets the shadow of consequence",
      "sex, parenthood, and class imagination as intertwined rather than separate topics",
      "It widens the album from private storm to generational fantasy, linking intimacy to the futures people allow themselves to picture.",
    ),
    interactionType: "layered-silhouettes",
    interactionHint:
      "Scroll slowly — silhouettes layer in, like figures assembling from memory.",
    prevSlug: "fertilizer",
    nextSlug: "sweet-life",
  },
  {
    number: 5,
    title: "Sweet Life",
    slug: "sweet-life",
    roomTitle: "Poolside Paradise",
    roomSubtitle: "Comfort, class, denial — paradise as isolation.",
    colorMood: ["#7bb8c9", "#f5e6c8", "#e8782a", "#faf7f2"],
    themes: ["excess", "class", "luxury-as-loneliness", "loneliness"],
    objects: ["pool", "champagne", "orange-light", "car"],
    museumLabel:
      "Palm shadow on gated water. The sweet life is real enough to touch and quiet enough to hurt.",
    essay: placeholderEssay(
      "Sweet Life",
      "luxury suburb atmosphere where beauty and isolation share the same address",
      "class comfort that decorates rather than resolves emotional absence",
      "It begins the album's luxury corridor that deepens in Super Rich Kids and contrasts sharply with Crack Rock's civic ruin.",
    ),
    interactionType: "luxury-reveal",
    interactionHint:
      "Hover over luxury objects — each reveals the emotional cost beneath the surface.",
    prevSlug: "sierra-leone",
    nextSlug: "not-just-money",
  },
  {
    number: 6,
    title: "Not Just Money",
    slug: "not-just-money",
    roomTitle: "Documentary Booth",
    roomSubtitle: "Money as value system, parent tongue, survival.",
    colorMood: ["#faf7f2", "#3d2b1f", "#1a1a1a", "#f5e6c8"],
    themes: ["class", "nostalgia", "america-in-background", "album-as-television"],
    objects: ["receipt", "kitchen-table", "money", "faded-photograph"],
    museumLabel:
      "A spoken interlude at the kitchen table — philosophy delivered as parental instruction, receipts as evidence.",
    essay: placeholderEssay(
      "Not Just Money",
      "a documentary pause where love, time, and safety are weighed against currency",
      "working-class and immigrant value transmission — what parents teach when they translate survival",
      "It interrupts the luxury rooms with plain language about what money is and is not, grounding the album's class themes.",
    ),
    interactionType: "value-arrange",
    interactionHint:
      "Arrange the values — money, love, time, safety, status — and see how the room responds.",
    prevSlug: "sweet-life",
    nextSlug: "super-rich-kids",
  },
  {
    number: 7,
    title: "Super Rich Kids",
    slug: "super-rich-kids",
    roomTitle: "Mansion Morning After",
    roomSubtitle: "Wealth, neglect, numbness, inherited sadness.",
    colorMood: ["#f5e6c8", "#e8782a", "#faf7f2", "#7bb8c9"],
    themes: ["excess", "class", "luxury-as-loneliness", "drugs", "loneliness"],
    objects: [
      "mansion",
      "champagne",
      "prescription-bottle",
      "pool",
      "money",
      "map",
    ],
    museumLabel:
      "This is not a song about being rich. It is a song about what wealth fails to parent.",
    essay: placeholderEssay(
      "Super Rich Kids",
      "a hungover mansion where every beautiful object witnesses emotional absence",
      "inherited wealth and parental neglect — numbness as a class condition",
      "It is the album's clearest statement that luxury decorates loneliness, setting up Pilot Jones's more volatile escape routes.",
    ),
    interactionType: "mansion-map",
    interactionHint:
      "Explore the mansion floorplan — each room reveals a different kind of absence.",
    prevSlug: "not-just-money",
    nextSlug: "pilot-jones",
  },
  {
    number: 8,
    title: "Pilot Jones",
    slug: "pilot-jones",
    roomTitle: "Flight Path Loop",
    roomSubtitle: "Addiction, attachment, escape that never lands.",
    colorMood: ["#7bb8c9", "#b8b5b0", "#3d2b1f", "#1a1a1a"],
    themes: ["drugs", "loneliness", "desire-and-distance", "love"],
    objects: [
      "pilot-goggles",
      "airplane-window",
      "motel-carpet",
      "prescription-bottle",
      "hotel-key",
      "bottle",
    ],
    museumLabel:
      "Departure as lifestyle — altitude without arrival, attachment circling the same airport forever.",
    essay: placeholderEssay(
      "Pilot Jones",
      "unstable atmosphere where escape routes loop back to the same motel carpet",
      "addiction and attachment intertwined — intimacy with someone who lives in perpetual departure",
      "It connects luxury numbness to bodily risk, preparing the ground for Crack Rock's wider civic lens.",
    ),
    interactionType: "flight-loop",
    interactionHint:
      "Trace the flight path — no matter where you click, the route loops back.",
    prevSlug: "super-rich-kids",
    nextSlug: "crack-rock",
  },
  {
    number: 9,
    title: "Crack Rock",
    slug: "crack-rock",
    roomTitle: "Civic Ruin",
    roomSubtitle: "Addiction, policing, neglect, community abandonment.",
    colorMood: ["#1a1a1a", "#e84530", "#3d2b1f", "#7bb8c9"],
    themes: ["drugs", "class", "america-in-background"],
    objects: ["cracked-pavement", "emergency-lights", "map"],
    museumLabel:
      "A room that refuses the myth of purely personal failure — system and body held in the same frame.",
    essay: placeholderEssay(
      "Crack Rock",
      "civic ruin where public infrastructure mirrors private breakage",
      "policing, poverty, and addiction as linked conditions rather than individual moral stories",
      "It is among the album's most serious rooms — a corrective to paradise and mansion corridors that precede it.",
    ),
    interactionType: "system-toggle",
    interactionHint:
      "Toggle between personal failure and system failure — watch the room's labels change.",
    prevSlug: "pilot-jones",
    nextSlug: "pyramids",
  },
  {
    number: 10,
    title: "Pyramids",
    slug: "pyramids",
    roomTitle: "The Centerpiece",
    roomSubtitle: "Ancient royalty, modern spectacle, time collapsed.",
    colorMood: ["#c2590a", "#f5e6c8", "#e84530", "#1a1a1a"],
    themes: [
      "excess",
      "sexuality",
      "class",
      "desire-and-distance",
      "america-in-background",
    ],
    objects: ["pyramid", "strip-club-neon", "money", "hotel-key", "hotel"],
    museumLabel:
      "Empire at the top, exploitation at the bottom — gold that cannot stop the fall through time.",
    essay: placeholderEssay(
      "Pyramids",
      "a vertical fall through history where royalty, labor, desire, and neon occupy one continuous room",
      "Black womanhood, spectacle, and capitalism staged as cinematic collapse",
      "It is the album's centerpiece installation — the largest room, connecting excess and America themes before the travel disorientation of Lost.",
    ),
    interactionType: "vertical-scroll",
    interactionHint:
      "Scroll downward — the world transforms from ancient gold to desert to club neon.",
    prevSlug: "crack-rock",
    nextSlug: "lost",
  },
  {
    number: 11,
    title: "Lost",
    slug: "lost",
    roomTitle: "Travel Montage",
    roomSubtitle: "Movement, escape, love as disorientation.",
    colorMood: ["#c2590a", "#f5e6c8", "#3d2b1f", "#7bb8c9"],
    themes: ["desire-and-distance", "class", "drugs", "love", "america-in-background"],
    objects: ["passport", "map", "hotel-key", "motel-carpet", "receipt", "car"],
    museumLabel:
      "Every route confident on the map, every arrival still lost — global movement without emotional coordinates.",
    essay: placeholderEssay(
      "Lost",
      "travel montage energy where romantic drift overlaps smuggling and global flow",
      "capitalism's circuits — borders, stamps, keys, routes that promise exit but deliver disorientation",
      "It extends Pyramids's scale into geographic movement, setting up White's intentional stillness.",
    ),
    interactionType: "city-map",
    interactionHint:
      "Click cities on the map — every route loops back to being lost.",
    prevSlug: "pyramids",
    nextSlug: "white",
  },
  {
    number: 12,
    title: "White",
    slug: "white",
    roomTitle: "The Rest Room",
    roomSubtitle: "Pause, breath, blankness, transition.",
    colorMood: ["#faf7f2", "#f5e6c8", "#b8b5b0"],
    themes: ["television", "loneliness", "album-as-television"],
    objects: ["white-room", "static", "orange-light"],
    museumLabel:
      "Dead air made sacred — a white gallery between broadcasts where orange appears only as shadow.",
    essay: placeholderEssay(
      "White",
      "negative space — instrumental breath where the exhibition allows quiet to be structural",
      "the social function of pause inside a media-saturated sequence",
      "As interlude, it resets the ear and eye before Monks's heat and Bad Religion's intimacy.",
    ),
    interactionType: "quiet",
    interactionHint:
      "This room asks for stillness — no interaction required. Breathe before continuing.",
    prevSlug: "lost",
    nextSlug: "monks",
  },
  {
    number: 13,
    title: "Monks",
    slug: "monks",
    roomTitle: "Festival Spectacle",
    roomSubtitle: "Performance, devotion, exoticism, stage heat.",
    colorMood: ["#e84530", "#c2590a", "#1a1a1a", "#3d2b1f"],
    themes: ["excess", "sexuality", "america-in-background"],
    objects: ["concert-lights", "prayer", "bottle"],
    museumLabel:
      "Crowd blur and robe flash — spirituality performed under lights hot enough to distort devotion into spectacle.",
    essay: placeholderEssay(
      "Monks",
      "festival atmosphere where spiritual imagery meets concert energy and desire",
      "exoticism and performance — how devotion becomes show under capitalism",
      "It reintroduces heat and crowd after White's pause, leading into Bad Religion's intimate opposite.",
    ),
    interactionType: "crowd-reaction",
    interactionHint:
      "Move your cursor — the silent crowd shifts and sways in response.",
    prevSlug: "white",
    nextSlug: "bad-religion",
  },
  {
    number: 14,
    title: "Bad Religion",
    slug: "bad-religion",
    roomTitle: "Taxi Confessional",
    roomSubtitle: "Queer longing, shame, prayer, unrequited love.",
    colorMood: ["#1a1a1a", "#7bb8c9", "#d4a5a5", "#e8782a"],
    themes: ["queer-longing", "love", "loneliness", "sexuality"],
    objects: ["taxi", "prayer", "phone-screen"],
    museumLabel:
      "The taxi becomes a temporary confession booth: public enough to be anonymous, private enough to fall apart.",
    essay: placeholderEssay(
      "Bad Religion",
      "backseat intimacy where spiritual ache and romantic impossibility share the same breath",
      "queer longing without explanatory footnotes — shame, prayer, and unrequited love in transit",
      "It is the album's confessional centerpiece before Pink Matter's cosmic scale and Forrest Gump's tender opposite.",
    ),
    interactionType: "taxi-confessional",
    interactionHint:
      "Choose confess, stay silent, or pray — each option reveals different reflective text.",
    prevSlug: "monks",
    nextSlug: "pink-matter",
  },
  {
    number: 15,
    title: "Pink Matter",
    slug: "pink-matter",
    roomTitle: "Cosmic Bedroom",
    roomSubtitle: "Flesh, consciousness, gender, desire, mystery.",
    colorMood: ["#d4a5a5", "#1a1a1a", "#3d2b1f", "#7bb8c9"],
    themes: ["sexuality", "love", "desire-and-distance"],
    objects: ["stars", "bedroom-ceiling"],
    museumLabel:
      "Body and cosmos in conversation — where does flesh end and wondering begin?",
    essay: placeholderEssay(
      "Pink Matter",
      "philosophical bedroom scaled to the night sky — flesh, mind, and mystery intertwined",
      "gender and consciousness as open questions rather than fixed categories",
      "It expands Bad Religion's ache into cosmic register before Forrest Gump returns longing to earthly tenderness.",
    ),
    interactionType: "body-mind-cosmos",
    interactionHint:
      "Toggle between body, mind, and cosmos — the room reorients around your selection.",
    prevSlug: "bad-religion",
    nextSlug: "forrest-gump",
  },
  {
    number: 16,
    title: "Forrest Gump",
    slug: "forrest-gump",
    roomTitle: "Running Memory",
    roomSubtitle: "Queer tenderness, innocence, admiration, sweetness.",
    colorMood: ["#7bb8c9", "#c2590a", "#faf7f2", "#f5e6c8"],
    themes: ["queer-longing", "love", "nostalgia"],
    objects: ["football-field", "field", "orange-light"],
    museumLabel:
      "Open green distance — admiration without demand, sweetness without spectacle, running as love language.",
    essay: placeholderEssay(
      "Forrest Gump",
      "field light and sincere warmth — tenderness allowed to be uncomplicated without being naive",
      "queer admiration staged as athletic poetry — innocence that the album rarely grants without complication",
      "It prepares the emotional landing for End's archive exit and guestbook invitation.",
    ),
    interactionType: "running-field",
    interactionHint:
      "Scroll to run — the figure keeps moving toward the horizon as memory loops.",
    prevSlug: "pink-matter",
    nextSlug: "end",
  },
  {
    number: 17,
    title: "End",
    slug: "end",
    roomTitle: "Archive Exit",
    roomSubtitle: "Memory, closure, voicemail, what remains.",
    colorMood: ["#3d2b1f", "#c2590a", "#b8b5b0", "#1a1a1a"],
    themes: ["nostalgia", "television", "album-as-television", "desire-and-distance"],
    objects: ["answering-machine", "car", "television", "orange-light", "phone-screen"],
    museumLabel:
      "The broadcast ends but the feeling does not — a message left after the signal cuts, invitation to add your own.",
    essay: placeholderEssay(
      "End",
      "night road and answering machine — closure as voice rather than resolution",
      "what remains after shared cultural event ends — memory distributed across listeners",
      "It mirrors Start's broadcast frame and hands the exhibition to the guestbook: your note becomes part of the archive.",
    ),
    interactionType: "guestbook-exit",
    interactionHint:
      "Leave a note in the guestbook — what stayed with you after the broadcast ended?",
    prevSlug: "forrest-gump",
    nextSlug: null,
  },
];

export const trackBySlug = Object.fromEntries(
  tracks.map((track) => [track.slug, track]),
) as Record<string, Track>;

export const trackByNumber = Object.fromEntries(
  tracks.map((track) => [track.number, track]),
) as Record<number, Track>;

export function getTrackBySlug(slug: string): Track | undefined {
  return trackBySlug[slug];
}

export function getAdjacentTracks(slug: string): {
  prev: Track | null;
  next: Track | null;
} {
  const track = trackBySlug[slug];
  if (!track) return { prev: null, next: null };
  return {
    prev: track.prevSlug ? trackBySlug[track.prevSlug] ?? null : null,
    next: track.nextSlug ? trackBySlug[track.nextSlug] ?? null : null,
  };
}

export function getTracksByTheme(themeId: string): Track[] {
  return tracks.filter((track) => track.themes.includes(themeId));
}

export function getTracksByObject(objectId: string): Track[] {
  return tracks.filter((track) => track.objects.includes(objectId));
}

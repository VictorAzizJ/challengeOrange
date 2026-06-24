export const thinkinBoutYouThoughts = [
  "I kept pretending it was weather, but it was you.",
  "The storm was easier to name than the longing.",
  "Some feelings do not disappear. They learn how to orbit.",
  "I typed it like a joke because sincerity felt too naked.",
  "There are messages that stay alive because they were never sent.",
  "Distance did not make it smaller. It only made it cinematic.",
  "From far away, every memory starts looking like a planet.",
  "The bed remembers what the mouth tries to make casual.",
  "A room can hold a feeling longer than a person can.",
  "Nostalgia is just longing with better lighting.",
  "I replayed the feeling until it started sounding like truth.",
  "Some songs are not songs. They are rooms you keep renting.",
  "The loop did not trap me. I chose it every time.",
  "I kept looking out like space could answer back.",
  "The phone became a small room where I could miss you quietly.",
  "This is where pretending became impossible.",
  "The picture is blurry because memory edits for mercy.",
  "The needle drops. The memory behaves like weather again.",
  "Every ceiling becomes a sky when you cannot sleep.",
  "I said I was fine the way people say they are not looking.",
] as const;

export type ThinkinBoutYouThought = (typeof thinkinBoutYouThoughts)[number];

let lastThoughtIndex = -1;

export function getNextThinkinBoutYouThought(): ThinkinBoutYouThought {
  const pool: readonly ThinkinBoutYouThought[] = thinkinBoutYouThoughts;

  if (pool.length === 1) {
    return pool[0];
  }

  let nextIndex = Math.floor(Math.random() * pool.length);
  while (nextIndex === lastThoughtIndex) {
    nextIndex = Math.floor(Math.random() * pool.length);
  }

  lastThoughtIndex = nextIndex;
  return pool[nextIndex];
}

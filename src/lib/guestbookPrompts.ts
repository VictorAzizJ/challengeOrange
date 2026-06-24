export const GUESTBOOK_PROMPTS = [
  "What track stayed with you?",
  "What color is this album to you?",
  "What room did you spend the most time in?",
  "What feeling shaped you after you left?",
  "What did the broadcast leave behind?",
] as const;

export type GuestbookPrompt = (typeof GUESTBOOK_PROMPTS)[number];

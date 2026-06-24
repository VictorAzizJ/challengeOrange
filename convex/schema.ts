import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  guestbook: defineTable({
    reflection: v.string(),
    prompt: v.string(),
    room: v.optional(v.string()),
    createdAt: v.number(),
  }),
  transmissions: defineTable({
    text: v.string(),
    createdAt: v.number(),
  }),
});

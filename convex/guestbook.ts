import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const submit = mutation({
  args: {
    reflection: v.string(),
    prompt: v.string(),
    room: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const reflection = args.reflection.trim();
    if (!reflection || reflection.length > 500) {
      throw new Error("Reflection must be between 1 and 500 characters.");
    }

    const recent = await ctx.db.query("guestbook").order("desc").take(20);
    const oneMinuteAgo = Date.now() - 60_000;
    const recentCount = recent.filter(
      (entry) => entry.createdAt > oneMinuteAgo,
    ).length;

    if (recentCount >= 10) {
      throw new Error("Too many notes right now. Please wait a moment.");
    }

    return await ctx.db.insert("guestbook", {
      reflection,
      prompt: args.prompt,
      room: args.room,
      createdAt: Date.now(),
    });
  },
});

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("guestbook")
      .order("desc")
      .take(50);
  },
});

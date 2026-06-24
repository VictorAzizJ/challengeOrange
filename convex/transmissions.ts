import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const MAX_LENGTH = 160;

export const submit = mutation({
  args: {
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const text = args.text.trim();
    if (!text || text.length > MAX_LENGTH) {
      throw new Error(
        `Transmission must be between 1 and ${MAX_LENGTH} characters.`,
      );
    }

    const recent = await ctx.db.query("transmissions").order("desc").take(30);
    const oneMinuteAgo = Date.now() - 60_000;
    const recentCount = recent.filter(
      (entry) => entry.createdAt > oneMinuteAgo,
    ).length;

    if (recentCount >= 8) {
      throw new Error("Relay congested. Please wait before transmitting again.");
    }

    return await ctx.db.insert("transmissions", {
      text,
      createdAt: Date.now(),
    });
  },
});

export const listForRelay = query({
  args: {},
  handler: async (ctx) => {
    const entries = await ctx.db
      .query("transmissions")
      .order("desc")
      .take(100);

    return entries.map((entry) => entry.text);
  },
});

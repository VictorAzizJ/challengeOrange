"use client";

import { useCallback, useMemo, useState } from "react";
import { GUESTBOOK_PROMPTS } from "@/lib/guestbookPrompts";
import { cn } from "@/lib/utils";

const MAX_LENGTH = 500;

interface GuestbookFormProps {
  onSubmit: (data: {
    reflection: string;
    prompt: string;
    room?: string;
  }) => Promise<void>;
  offline?: boolean;
}

export function GuestbookForm({ onSubmit, offline = false }: GuestbookFormProps) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [reflection, setReflection] = useState("");
  const [room, setRoom] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  const prompt = GUESTBOOK_PROMPTS[promptIndex];
  const remaining = MAX_LENGTH - reflection.length;

  const rotatePrompt = useCallback(() => {
    setPromptIndex((current) => (current + 1) % GUESTBOOK_PROMPTS.length);
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const trimmed = reflection.trim();
    if (!trimmed) {
      setStatus("error");
      setErrorMessage("Please write a reflection before submitting.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      await onSubmit({
        reflection: trimmed,
        prompt,
        room: room.trim() || undefined,
      });
      setReflection("");
      setRoom("");
      setStatus("success");
      rotatePrompt();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not submit your note. Please try again.",
      );
    }
  };

  const statusMessage = useMemo(() => {
    if (status === "success") {
      return "Your note has been added to the wall. Thank you for visiting.";
    }
    return errorMessage;
  }, [status, errorMessage]);

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-ink/10 bg-paper p-6 shadow-[0_1px_0_rgba(26,26,26,0.04)] md:p-8"
      aria-labelledby="guestbook-form-heading"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-caption mb-2 text-orange-burn">Leave a note</p>
          <h2
            id="guestbook-form-heading"
            className="font-display text-xl tracking-wide text-ink md:text-2xl"
          >
            {prompt}
          </h2>
        </div>
        <button
          type="button"
          onClick={rotatePrompt}
          className="text-caption rounded-sm border border-ink/15 px-3 py-2 text-ink/60 transition-colors hover:border-orange-burn/30 hover:text-orange-burn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50"
        >
          Another prompt
        </button>
      </div>

      <p className="mb-6 text-sm text-ink/50">
        Describe feelings, colors, and rooms — not full lyrics. Your note becomes
        part of the exhibition archive.
      </p>

      {offline && (
        <p className="mb-6 rounded-sm border border-ink/10 bg-paper-texture px-4 py-3 text-sm text-ink/60">
          Guestbook storage is offline. Set{" "}
          <code className="text-orange-burn">NEXT_PUBLIC_CONVEX_URL</code> and run{" "}
          <code className="text-orange-burn">npm run convex:dev</code> to enable
          submissions.
        </p>
      )}

      <label className="mb-2 block">
        <span className="text-caption text-ink/50">Your reflection</span>
        <textarea
          value={reflection}
          onChange={(event) => setReflection(event.target.value)}
          maxLength={MAX_LENGTH}
          rows={5}
          placeholder="The room that stayed with me felt like..."
          className="mt-2 w-full resize-y rounded-sm border border-ink/15 bg-paper px-4 py-3 text-base leading-relaxed text-ink placeholder:text-ink/30 focus-visible:border-orange-burn/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/20"
          disabled={status === "submitting" || offline}
          required
        />
      </label>

      <div className="mb-6 flex items-center justify-between gap-4">
        <span
          className={cn(
            "text-xs tabular-nums",
            remaining < 40 ? "text-orange-burn" : "text-ink/40",
          )}
        >
          {remaining} characters remaining
        </span>
      </div>

      <label className="mb-8 block">
        <span className="text-caption text-ink/50">Room (optional)</span>
        <input
          type="text"
          value={room}
          onChange={(event) => setRoom(event.target.value)}
          maxLength={80}
          placeholder="e.g. Thinkin Bout You, Bad Religion, the lobby"
          className="mt-2 w-full rounded-sm border border-ink/15 bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink/30 focus-visible:border-orange-burn/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/20"
          disabled={status === "submitting" || offline}
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting" || offline}
        className="text-caption rounded-sm border border-orange-burn/30 bg-orange-burn/10 px-6 py-3 text-orange-burn transition-colors hover:bg-orange-burn/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-burn/50 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? "Adding to the wall..." : "Add to guestbook"}
      </button>

      {statusMessage && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={cn(
            "mt-4 text-sm",
            status === "success" ? "text-deep-brown/80" : "text-neon-red",
          )}
        >
          {statusMessage}
        </p>
      )}
    </form>
  );
}

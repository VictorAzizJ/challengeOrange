"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const MAX_LENGTH = 160;

interface LeaveTransmissionPromptProps {
  onSubmit: (text: string) => Promise<void>;
}

export function LeaveTransmissionPrompt({ onSubmit }: LeaveTransmissionPromptProps) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const trimmed = text.trim();
    if (!trimmed) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      await onSubmit(trimmed);
      setText("");
      setStatus("sent");
      window.setTimeout(() => {
        setOpen(false);
        setStatus("idle");
      }, 1800);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not queue transmission.",
      );
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-3 text-left text-[0.55rem] uppercase tracking-[0.28em] text-cyan-200/35 transition hover:text-cyan-200/55 md:text-[0.58rem]"
      >
        + leave transmission
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 border-t border-cyan-300/10 pt-3">
      <label htmlFor="visitor-transmission" className="sr-only">
        Anonymous transmission
      </label>
      <div className="flex items-start gap-2">
        <span className="pt-2 text-cyan-300/45" aria-hidden="true">
          &gt;
        </span>
        <textarea
          id="visitor-transmission"
          value={text}
          onChange={(event) => setText(event.target.value.slice(0, MAX_LENGTH))}
          rows={2}
          maxLength={MAX_LENGTH}
          disabled={status === "submitting"}
          placeholder="type a signal..."
          className={cn(
            "min-h-[2.75rem] flex-1 resize-none bg-transparent font-mono text-xs leading-relaxed text-cyan-50/85 outline-none placeholder:text-cyan-200/25 md:text-sm",
            status === "submitting" && "opacity-50",
          )}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <p className="text-[0.5rem] uppercase tracking-[0.22em] text-cyan-200/25">
          {status === "sent" ? "// signal queued" : "// anonymous relay"}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setStatus("idle");
              setErrorMessage("");
            }}
            className="text-[0.55rem] uppercase tracking-[0.22em] text-cyan-200/35 hover:text-cyan-200/55"
          >
            cancel
          </button>
          <button
            type="submit"
            disabled={status === "submitting" || !text.trim()}
            className="text-[0.55rem] uppercase tracking-[0.22em] text-orange-200/55 transition hover:text-orange-100/75 disabled:opacity-40"
          >
            {status === "submitting" ? "sending..." : "transmit"}
          </button>
        </div>
      </div>

      {status === "error" && errorMessage && (
        <p className="mt-2 text-[0.55rem] text-orange-200/55">{errorMessage}</p>
      )}
    </form>
  );
}

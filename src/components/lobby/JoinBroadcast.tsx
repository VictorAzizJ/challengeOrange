"use client";

import { useSyncExternalStore, useState } from "react";
import {
  getExperienceMembershipSnapshot,
  joinExperience,
  subscribeExperienceMembership,
} from "@/lib/experienceMembership";
import { cn } from "@/lib/utils";

const buttonClassName = cn(
  "text-caption rounded-sm border border-paper/20 bg-ink/20 px-5 py-2.5 text-paper/80 backdrop-blur-sm transition-colors",
  "hover:border-champagne/35 hover:bg-ink/35 hover:text-paper",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
);

export function JoinBroadcast() {
  const joined = useSyncExternalStore(
    subscribeExperienceMembership,
    getExperienceMembershipSnapshot,
    () => false,
  );
  const [justJoined, setJustJoined] = useState(false);

  function handleJoin() {
    joinExperience();
    setJustJoined(true);
  }

  if (joined) {
    return (
      <p className="text-caption mt-6 text-champagne/70">
        {justJoined
          ? "Tuned in. Anonymous transmissions unlock inside the rooms."
          : "You are tuned in to the broadcast."}
      </p>
    );
  }

  return (
    <div className="mt-8 flex flex-col items-center gap-2">
      <button type="button" onClick={handleJoin} className={buttonClassName}>
        Join the broadcast
      </button>
      <p className="max-w-sm text-xs leading-relaxed text-paper/50">
        Sign up to leave anonymous transmissions from inside the experience.
      </p>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, useSyncExternalStore } from "react";
import { tornadoHotspot } from "@/data/thinkinBoutYouHotspots";
import {
  getExperienceMembershipSnapshot,
  subscribeExperienceMembership,
} from "@/lib/experienceMembership";
import { addLocalTransmission } from "@/lib/visitorTransmissions";
import { AmbientSceneOverlay } from "./AmbientSceneOverlay";
import { BroadcastRoomBackground } from "./BroadcastRoomBackground";
import type { TransmissionPhase } from "./SpaceTransmissionFeed";

const SpaceTransmissionFeed = dynamic(
  () =>
    import("./SpaceTransmissionFeed").then((mod) => mod.SpaceTransmissionFeed),
  { ssr: false },
);

function ExhibitionLabel() {
  return (
    <section className="absolute left-4 top-4 z-30 max-w-[min(18rem,80vw)] rounded-[1.5rem] border border-orange-100/10 bg-black/45 p-4 shadow-[0_0_35px_rgba(0,0,0,0.35)] backdrop-blur-xl md:left-10 md:top-10 md:max-w-md md:rounded-[2rem] md:p-6">
      <p className="text-[0.65rem] uppercase tracking-[0.45em] text-orange-200/60 md:text-xs">
        Room 02
      </p>

      <h1 className="mt-2 font-serif text-3xl leading-none text-orange-50 md:mt-3 md:text-6xl">
        Thinkin Bout You
      </h1>

      <p className="mt-3 max-w-sm text-xs leading-5 text-orange-100/75 md:mt-4 md:text-sm md:leading-6">
        A lofi space-station bedroom where memory becomes weather. Hidden
        transmissions drift in from deep space, one every minute.
      </p>
    </section>
  );
}

export function ThinkinBoutYouExperience() {
  const joined = useSyncExternalStore(
    subscribeExperienceMembership,
    getExperienceMembershipSnapshot,
    () => false,
  );
  const [transmissionPhase, setTransmissionPhase] =
    useState<TransmissionPhase>("receiving");

  const handleLeaveTransmission = useCallback(async (text: string) => {
    addLocalTransmission(text);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black text-orange-50">
      <BroadcastRoomBackground />

      <AmbientSceneOverlay
        activeType={
          transmissionPhase === "receiving" ? tornadoHotspot.type : undefined
        }
      />

      <ExhibitionLabel />

      <SpaceTransmissionFeed
        onPhaseChange={setTransmissionPhase}
        canLeaveTransmission={joined}
        onLeaveTransmission={handleLeaveTransmission}
        showJoinPrompt
      />
    </div>
  );
}

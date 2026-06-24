"use client";

import { Press_Start_2P, Share_Tech_Mono } from "next/font/google";
import type { Track } from "@/data/tracks";
import { getAdjacentTracks } from "@/data/tracks";
import { getRoomTheme, roomThemeToCssVars } from "@/data/roomThemes";
import { cn } from "@/lib/utils";
import "@/styles/start-room.css";
import { InsightDrawer } from "./InsightDrawer";
import { RoomNavigation } from "./RoomNavigation";
import { BroadcastMoodPlate } from "./interactions/BroadcastMoodPlate";
import { ChannelProvider } from "./interactions/ChannelContext";
import { ChannelSwitch } from "./interactions/ChannelSwitch";
import { StartRoomAtmosphere } from "./interactions/StartRoomAtmosphere";

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ps1-pixel",
  display: "swap",
});

const shareTechMono = Share_Tech_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-ps1-mono",
  display: "swap",
});

function formatRoomNumber(number: number) {
  return String(number).padStart(2, "0");
}

interface StartRoomShellProps {
  track: Track;
}

export function StartRoomShell({ track }: StartRoomShellProps) {
  const { prev, next } = getAdjacentTracks(track.slug);
  const theme = getRoomTheme(track.slug);

  return (
    <ChannelProvider>
      <StartRoomAtmosphere
        className={cn(
          pressStart2P.variable,
          shareTechMono.variable,
          "start-room min-h-dvh min-h-screen",
        )}
      >
        <article
          className={cn(
            "room-theme",
            `room-theme--${track.slug}`,
            `room-texture--${theme.texture}`,
            `room-animation--${theme.animation}`,
            `room-border--${theme.borderStyle}`,
          )}
          style={roomThemeToCssVars(theme)}
          data-room-slug={track.slug}
          data-room-shell={theme.shell}
        >
          <section
            className="relative flex min-h-dvh min-h-screen flex-col"
            aria-label={`${track.title} room experience`}
          >
            {/* Hero: remote at top of viewport — no scroll required to reach controls */}
            <div className="relative z-10 shrink-0 px-4 pt-4 md:px-8 md:pt-6">
              <div className="mx-auto w-full max-w-5xl">
                <p className="ps1-flicker mb-3 text-center text-[0.4rem] leading-relaxed text-white/50 md:mb-4 md:text-[0.45rem]">
                  Room {formatRoomNumber(track.number)}
                  <span className="text-orange-sunset"> · </span>
                  {track.title}
                </p>

                <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start lg:justify-center lg:gap-10">
                  {/* Remote — primary hero, first in tab order and immediately visible */}
                  <div className="mx-auto w-full shrink-0 lg:mx-0 lg:w-auto">
                    <ChannelSwitch variant="ps1" layout="hero" />
                  </div>

                  {/* CRT television screen — secondary, below remote on mobile */}
                  <div className="w-full flex-1 lg:max-w-2xl">
                    <div className="crt-bezel">
                      <div className="crt-screen">
                        <BroadcastMoodPlate
                          track={track}
                          variant="crt"
                          className="aspect-[4/3] w-full"
                        />
                        <div className="crt-scanlines" aria-hidden="true" />
                        <div className="crt-glow" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="mt-3 text-center text-[0.6rem] uppercase tracking-[0.2em] text-white/30">
                      Channel Orange Broadcast
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-center text-[0.45rem] leading-relaxed text-white/50 md:text-[0.5rem]">
                  {track.interactionHint}
                </p>
              </div>
            </div>

            {/* Room context — optional depth below the interaction */}
            <header className="sr-only">
              <h1>{track.title}</h1>
              <p>{track.roomSubtitle}</p>
              {track.roomTitle !== track.title && <p>{track.roomTitle}</p>}
            </header>

            <InsightDrawer
              track={track}
              className={theme.chrome?.drawerTrigger}
              panelClassName={theme.chrome?.drawerPanel}
            />
            <RoomNavigation
              prev={prev}
              next={next}
              variant="compact"
              className={theme.chrome?.nav}
            />
          </section>
        </article>
      </StartRoomAtmosphere>
    </ChannelProvider>
  );
}

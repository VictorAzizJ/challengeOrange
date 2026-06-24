import type { Track } from "@/data/tracks";

import { getAdjacentTracks } from "@/data/tracks";

import { getRoomTheme, type RoomTheme } from "@/data/roomThemes";

import { cn } from "@/lib/utils";

import { InsightDrawer } from "./InsightDrawer";

import { MoodPlate } from "./MoodPlate";

import { RoomHeader } from "./RoomHeader";

import { RoomNavigation } from "./RoomNavigation";

import { RoomThemeShell } from "./RoomThemeShell";



interface TrackRoomProps {

  track: Track;

  children?: React.ReactNode;

  moodPlate?: React.ReactNode;

  theme?: RoomTheme;

}



export function TrackRoom({

  track,

  children,

  moodPlate,

  theme: themeOverride,

}: TrackRoomProps) {

  const { prev, next } = getAdjacentTracks(track.slug);

  const theme = themeOverride ?? getRoomTheme(track.slug);

  const hasInteraction = Boolean(children);



  return (

    <RoomThemeShell slug={track.slug} theme={theme}>

      <section

        className="relative flex min-h-dvh min-h-screen flex-col"

        aria-label={`${track.title} room experience`}

      >

        <RoomHeader

          track={track}

          variant="compact"

          className={theme.chrome?.header}

        />



        <div

          className={cn(

            "flex min-h-0 flex-1 flex-col",

            hasInteraction ? "justify-between" : "",

          )}

        >

          <div

            className={cn(

              "room-theme__mood min-h-0 w-full",

              hasInteraction ? "flex-[1.1] shrink" : "flex-1",

            )}

          >

            {moodPlate ?? (

              <MoodPlate track={track} fill className="h-full" />

            )}

          </div>



          {hasInteraction && (

            <div

              className="mx-auto flex w-full max-w-4xl shrink-0 flex-col px-6 py-6 md:px-8 md:py-8"

              aria-labelledby="interaction-heading"

            >

              <p

                id="interaction-heading"

                className="sr-only"

              >

                Interactive Moment

              </p>

              <p

                className={cn(

                  "mb-5 text-center text-xs italic",

                  theme.chrome?.interactionHint ?? "text-[var(--room-text-muted)]",

                )}

              >

                {track.interactionHint}

              </p>

              {children}

            </div>

          )}

        </div>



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

    </RoomThemeShell>

  );

}


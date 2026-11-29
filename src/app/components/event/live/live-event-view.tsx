"use client";

import type { LeagueEvent } from "@/app/interfaces/league";
import { MotionConfig } from "motion/react";
import { LiveStormPuttBoard } from "./live-stormputt";
import { LiveCornholeBoard } from "./live-cornhole";
import { LiveStationsBoard } from "./live-stations";

interface LiveEventViewProps {
  event: LeagueEvent;
  /** Not shown on the boards; kept so callers don't need to change. */
  leagueTitle?: string;
}

/** Full-screen TV board for the event's format. */
export function LiveEventView({ event }: LiveEventViewProps) {
  // Row springs and other motion/react animations follow the viewer's
  // reduced-motion setting.
  return (
    <MotionConfig reducedMotion="user">
      <Board event={event} />
    </MotionConfig>
  );
}

function Board({ event }: { event: LeagueEvent }) {
  switch (event.format) {
    case "cornhole":
      return <LiveCornholeBoard event={event} />;
    case "stormputt":
    case "stormputt18":
      return <LiveStormPuttBoard event={event} />;
    case "stations":
      return <LiveStationsBoard event={event} />;
    default:
      return (
        <div className="flex h-dvh items-center justify-center bg-(--tv-page) text-muted-foreground">
          Live view is not available for this event format.
        </div>
      );
  }
}

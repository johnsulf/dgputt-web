"use client";

import { use, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { fetchLeagueDetails } from "@/lib/league-service";
import { useLiveEvent } from "@/app/components/event/live/use-live-event";
import { LiveEventView } from "@/app/components/event/live/live-event-view";
import type { LeagueInstance } from "@/app/interfaces/league";
import Link from "next/link";
import { useDocumentTitle } from "@/lib/use-document-title";

export default function LivePage({
  params,
}: {
  params: Promise<{ id: string; eventId: string }>;
}) {
  const { id, eventId } = use(params);
  const { user, dataUid, loading: authLoading } = useAuth();
  const [league, setLeague] = useState<LeagueInstance | null>(null);
  const [checking, setChecking] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setChecking(false);
      return;
    }

    async function checkAdmin() {
      try {
        const data = await fetchLeagueDetails(id);
        setLeague(data);
        setIsAdmin(!!dataUid && (data?.admins?.includes(dataUid) ?? false));
      } catch (error) {
        console.error("Failed to load league:", error);
      }
      setChecking(false);
    }

    checkAdmin();
  }, [id, user, dataUid, authLoading]);

  const { event, loading: eventLoading } = useLiveEvent(
    isAdmin ? id : "",
    isAdmin ? eventId : "",
  );
  useDocumentTitle(event ? `${event.title || "Event"} · Live board` : null);

  if (authLoading || checking) {
    return (
      <div className="flex h-dvh items-center justify-center">
        <div className="text-(--tv-muted)">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4">
        <p className="text-(--tv-muted)">Log in to access the live view.</p>
        <Link
          href="/auth"
          className="rounded-lg bg-(--tv-tile-active) px-4 py-2 text-sm text-(--tv-ink) hover:bg-(--tv-track-strong)"
        >
          Login
        </Link>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4">
        <p className="text-(--tv-muted)">
          You must be a league admin to access the live view.
        </p>
        <Link
          href={`/leagues/${id}`}
          className="rounded-lg bg-(--tv-tile-active) px-4 py-2 text-sm text-(--tv-ink) hover:bg-(--tv-track-strong)"
        >
          Back to league
        </Link>
      </div>
    );
  }

  if (eventLoading) {
    return (
      <div className="flex h-dvh items-center justify-center">
        <div className="text-(--tv-muted)">Connecting to live data...</div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex h-dvh flex-col items-center justify-center gap-4">
        <p className="text-(--tv-muted)">Event not found.</p>
        <Link
          href={`/leagues/${id}`}
          className="rounded-lg bg-(--tv-tile-active) px-4 py-2 text-sm text-(--tv-ink) hover:bg-(--tv-track-strong)"
        >
          Back to league
        </Link>
      </div>
    );
  }

  return <LiveEventView event={event} leagueTitle={league?.title} />;
}

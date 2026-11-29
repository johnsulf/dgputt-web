import type {
  BarState,
  LiveScore,
  MatchStatus,
  MatchView,
  RoundStats,
} from "@/lib/cornhole-live";

// Pieces shared by the live event pages (light) and TV boards (dark).

type Tone = "light" | "dark";

export function LiveDot({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 rounded-full animate-dgpulse motion-reduce:animate-none ${className}`}
    />
  );
}

const MOVEMENT_COLOURS: Record<
  Tone,
  { up: string; down: string; same: string }
> = {
  light: {
    up: "text-success",
    down: "text-destructive",
    same: "text-muted-foreground/50",
  },
  dark: {
    up: "text-(--tv-up)",
    down: "text-(--tv-down)",
    same: "text-subtle-foreground",
  },
};

/** The player's group this round, on their playing card. Not on standings. */
export function GroupTag({ group, tone }: { group?: number; tone: Tone }) {
  if (group == null) return null;
  return (
    <span
      className={`text-xs font-semibold ${
        tone === "light" ? "text-muted-foreground" : "text-(--tv-muted)"
      }`}
    >
      Group {group}
    </span>
  );
}

/**
 * Bracket standings, last column: the stage a participant went out in
 * ("QF", "SF", "F"), or a yellow "W" for the champion. Empty while still in.
 */
export function StageCell({ out, tone }: { out?: string; tone: Tone }) {
  if (out === "W") {
    return (
      <span className="justify-self-end rounded-full bg-secondary px-1.5 text-[11px] font-bold text-foreground">
        W
      </span>
    );
  }
  return (
    <span
      className={`text-right text-xs font-semibold ${
        tone === "light" ? "text-muted-foreground" : "text-(--tv-muted)"
      }`}
    >
      {out ?? ""}
    </span>
  );
}

/** Places moved since the previous round: arrow plus count, dash if none. */
export function Movement({ value, tone }: { value: number; tone: Tone }) {
  const colours = MOVEMENT_COLOURS[tone];
  const colour =
    value > 0 ? colours.up : value < 0 ? colours.down : colours.same;
  const path =
    value > 0
      ? "M7 14l5-5 5 5z"
      : value < 0
        ? "M7 10l5 5 5-5z"
        : "M19 13H5v-2h14z";

  return (
    <span
      className={`flex items-center overflow-hidden text-[11px] font-bold ${colour}`}
      aria-label={
        value > 0 ? `Up ${value}` : value < 0 ? `Down ${-value}` : "No change"
      }
    >
      <svg
        viewBox="0 0 24 24"
        className="-mx-1 size-5 shrink-0"
        fill="currentColor"
      >
        <path d={path} />
      </svg>
      {value !== 0 && Math.abs(value)}
    </span>
  );
}

const NOW_COLOURS: Record<
  Tone,
  { ahead: string; behind: string; tied: string }
> = {
  light: {
    ahead: "text-success-strong",
    behind: "text-destructive",
    tied: "text-subtle-foreground",
  },
  dark: {
    ahead: "text-(--tv-up)",
    behind: "text-(--tv-down)",
    tied: "text-(--tv-muted)",
  },
};

/**
 * A participant's match this round: the live score (coloured by who leads)
 * while it plays, else "Waiting" or "Done".
 */
export function NowScore({
  now,
  state,
  tone,
  className = "",
}: {
  now?: LiveScore;
  state?: MatchStatus;
  tone: Tone;
  className?: string;
}) {
  if (!now) {
    if (state !== "upcoming" && state !== "final") return <span />;
    return (
      <span className="text-center text-[11px] font-semibold text-muted-foreground">
        {state === "final" ? "Done" : "Waiting"}
      </span>
    );
  }
  const colours = NOW_COLOURS[tone];
  const colour =
    now.me > now.opp
      ? colours.ahead
      : now.me < now.opp
        ? colours.behind
        : colours.tied;
  return (
    <span
      className={`text-center font-bold tabular-nums ${colour} ${className}`}
    >
      {now.me}–{now.opp}
    </span>
  );
}

const BAR_COLOURS: Record<Tone, Record<BarState, string>> = {
  light: {
    winner: "bg-foreground",
    loser: "bg-track-strong",
    leading: "bg-primary",
    trailing: "bg-primary/50",
  },
  dark: {
    winner: "bg-secondary",
    loser: "bg-(--tv-bar-loser)",
    leading: "bg-(--tv-bar-leading)",
    trailing: "bg-(--tv-bar-trailing)",
  },
};

const SCORE_GRID: Record<
  Tone,
  { grid: string; name: string; track: string; score: string; ink: string }
> = {
  light: {
    grid: "grid-cols-[minmax(0,1fr)_minmax(80px,150px)_40px] gap-x-3.5 gap-y-2.5",
    name: "text-base",
    track: "bg-track",
    score: "text-2xl",
    ink: "text-foreground",
  },
  dark: {
    grid: "grid-cols-[minmax(0,1fr)_110px_40px] gap-x-3 gap-y-1.5",
    name: "text-[17px]",
    track: "bg-white/8",
    score: "text-[28px]",
    ink: "text-(--tv-ink)",
  },
};

/**
 * Two rows (player1 then player2): name, score bar, score. A walkover shows
 * only the player who has it; there is no opponent or score to show.
 * `compact` narrows the bar and score for three tiles across.
 */
export function MatchScoreGrid({
  match,
  tone,
  compact = false,
}: {
  match: MatchView;
  tone: Tone;
  compact?: boolean;
}) {
  const s = compact
    ? {
        ...SCORE_GRID[tone],
        grid: "grid-cols-[minmax(0,1fr)_56px_32px] gap-x-2.5 gap-y-1.5",
        name: "text-[15px]",
        score: "text-2xl",
      }
    : SCORE_GRID[tone];
  if (match.walkoverPlayer) {
    return (
      <span
        className={`block min-w-0 truncate leading-[1.2] font-bold ${s.name} ${s.ink}`}
        title={match.walkoverPlayer}
      >
        {match.walkoverPlayer}
      </span>
    );
  }
  return (
    <div className={`grid items-center ${s.grid}`}>
      {match.sides.map((side, i) => {
        const ink = side.lost ? "text-muted-foreground" : s.ink;
        return (
          <div key={i} className="contents">
            <span
              className={`min-w-0 leading-[1.2] ${s.name} ${ink} ${
                side.lost ? "font-medium" : "font-bold"
              }`}
            >
              <span className="block truncate" title={side.name}>
                {side.name}
              </span>
              {side.players && (
                <span className="block truncate text-[0.8em] font-medium text-muted-foreground">
                  {side.players}
                </span>
              )}
            </span>
            <span className={`h-2 overflow-hidden rounded ${s.track}`}>
              <span
                className={`block h-full rounded transition-[width] duration-800 ease-in-out motion-reduce:transition-none ${
                  BAR_COLOURS[tone][side.bar]
                }`}
                style={{ width: `${side.barPct}%` }}
              />
            </span>
            <span
              className={`text-right font-display leading-none font-bold tabular-nums ${s.score} ${ink}`}
            >
              {side.score}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const STATUS_PILL: Record<Tone, Record<MatchView["status"], string>> = {
  light: {
    live: "bg-success/12 text-success-strong px-2.5 py-0.75",
    final: "bg-track text-subtle-foreground px-2.5 py-0.75",
    upcoming: "border border-track-strong text-muted-foreground px-2.5 py-0.5",
  },
  dark: {
    live: "bg-success/22 text-(--tv-up) px-2.25 py-0.5",
    final: "bg-white/8 text-(--tv-muted) px-2.25 py-0.5",
    upcoming: "text-muted-foreground px-2.25 py-0.5",
  },
};

const STATUS_LABEL: Record<MatchView["status"], string> = {
  live: "Live",
  final: "Final",
  upcoming: "Not started",
};

export function MatchStatusPill({
  match,
  tone,
}: {
  match: MatchView;
  tone: Tone;
}) {
  const { status } = match;
  return (
    <span
      className={`ml-auto inline-flex items-center gap-1.5 rounded-full font-bold ${STATUS_PILL[tone][status]}`}
    >
      {status === "live" &&
        (tone === "light" ? (
          <LiveDot className="size-1.75 bg-success" />
        ) : (
          <span className="size-1.5 rounded-full bg-live" />
        ))}
      {match.walkoverPlayer ? "Walkover" : STATUS_LABEL[status]}
    </span>
  );
}

/** Round progress: finished segment, then playing segment, rest empty. */
export function RoundProgressBar({
  stats,
  tone,
  className = "",
  finishedClassName,
}: {
  stats: RoundStats;
  tone: Tone;
  className?: string;
  /** Overrides the finished segment colour. */
  finishedClassName?: string;
}) {
  const pct = (n: number) => (stats.total > 0 ? (n / stats.total) * 100 : 0);
  return (
    <div
      className={`flex gap-0.5 overflow-hidden ${
        tone === "light" ? "bg-foreground/10" : "bg-white/12"
      } ${className}`}
    >
      <div
        className={`h-full transition-[width] duration-800 ease-in-out motion-reduce:transition-none ${
          finishedClassName ??
          (tone === "light" ? "bg-foreground" : "bg-secondary")
        }`}
        style={{ width: `${pct(stats.finished)}%` }}
      />
      <div
        className={`h-full transition-[width] duration-800 ease-in-out motion-reduce:transition-none ${
          tone === "light" ? "bg-success" : "bg-live"
        }`}
        style={{ width: `${pct(stats.playing)}%` }}
      />
    </div>
  );
}

/**
 * Background for a hit rate p (0-1): deeper blue for better putting.
 * Returns a CSS colour for an inline style.
 */
export function heatColour(p: number, tone: Tone): string {
  const level = Math.min(1, Math.max(0, (p - 0.3) / 0.65));
  const [colour, alpha] =
    tone === "light"
      ? ["var(--primary)", 0.05 + level * 0.5]
      : ["var(--tv-bar-leading)", 0.08 + level * 0.47];
  return `color-mix(in srgb, ${colour} ${(alpha * 100).toFixed(1)}%, transparent)`;
}

const POINTS_PILL: Record<Tone, [string, string, string]> = {
  light: [
    "bg-track text-foreground",
    "bg-secondary/35 text-foreground",
    "bg-secondary text-foreground",
  ],
  dark: [
    "bg-white/8 text-(--tv-muted)",
    "bg-secondary/22 text-secondary",
    "bg-secondary text-foreground",
  ],
};

/** Points-per-hit pill for a station: x1, x2, x3 (3 and up share a style). */
export function PointsPill({
  points,
  tone,
  className = "",
}: {
  points: number;
  tone: Tone;
  className?: string;
}) {
  const style = POINTS_PILL[tone][Math.min(Math.max(points, 1), 3) - 1];
  return (
    <span className={`shrink-0 rounded-full font-bold ${style} ${className}`}>
      ×{points}
    </span>
  );
}

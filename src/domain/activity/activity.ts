import { UserId } from "@domain/user/user";

export const activityKinds = ["signedIn", "worked"] as const;

export type ActivityKind = (typeof activityKinds)[number];

export const isValidActivityKind = (kind: string): kind is ActivityKind =>
  activityKinds.includes(kind as ActivityKind);

export type ActivityEventId = string;

export type ActivityEvent = {
  id: ActivityEventId;
  userId: UserId;
  kind: ActivityKind;
  createdAt: number;
};

export type WeeklyActivity = {
  weekStart: number;
  activeUsers: number;
  signedInUsers: number;
  workedUsers: number;
};

export type ActivityReadout = {
  currentWeek: WeeklyActivity;
  weeks: WeeklyActivity[];
  recordingSince: number | null;
};

export const RECENT_WEEKS = 6;

export const ACTIVE_USER_DEFINITION =
  "A weekly active user signs in and does at least one piece of work in the same Monday-to-Sunday week. A sign-in on its own does not count. The week starts on Monday at 00:00 UTC.";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DAYS_PER_WEEK = 7;

export const getWeekStart = (date: Date): Date => {
  const start = new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
  );
  const daysSinceMonday = (start.getUTCDay() + 6) % 7;

  start.setUTCDate(start.getUTCDate() - daysSinceMonday);

  return start;
};

// Oldest first, so the last entry is the week in progress.
export const getWeekStarts = (count: number, from: Date): Date[] => {
  const currentWeekStart = getWeekStart(from);

  return Array.from({ length: count }, (_, index) => {
    const weekStart = new Date(currentWeekStart);
    weekStart.setUTCDate(
      weekStart.getUTCDate() - (count - 1 - index) * DAYS_PER_WEEK
    );

    return weekStart;
  });
};

export const summarizeWeeks = (
  events: ActivityEvent[],
  weekStarts: Date[]
): WeeklyActivity[] =>
  weekStarts.map((weekStart) => {
    const start = weekStart.getTime();
    const end = start + DAYS_PER_WEEK * MS_PER_DAY;
    const signedInUsers = new Set<UserId>();
    const workedUsers = new Set<UserId>();

    events.forEach((event) => {
      if (event.createdAt < start || event.createdAt >= end) return;

      if (event.kind === "signedIn") {
        signedInUsers.add(event.userId);
      } else {
        workedUsers.add(event.userId);
      }
    });

    let activeUsers = 0;
    workedUsers.forEach((userId) => {
      if (signedInUsers.has(userId)) activeUsers += 1;
    });

    return {
      weekStart: start,
      activeUsers,
      signedInUsers: signedInUsers.size,
      workedUsers: workedUsers.size,
    };
  });

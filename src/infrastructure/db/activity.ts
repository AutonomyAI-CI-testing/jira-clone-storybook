import { UserId } from "@domain/user/user";
import {
  ActivityEvent,
  ActivityKind,
  ActivityReadout,
  RECENT_WEEKS,
  getWeekStarts,
  isValidActivityKind,
  summarizeWeeks,
} from "@domain/activity/activity";
import { db } from "./db.server";

type RecordActivityInput = {
  userId: UserId;
  kind: ActivityKind;
};

export const recordActivity = async (
  input: RecordActivityInput
): Promise<void> => {
  await db.activityEvent.create({
    data: {
      userId: input.userId,
      kind: input.kind,
    },
  });
};

interface GetActivityReadoutOptions {
  weeks?: number;
  now?: Date;
}

export const getActivityReadout = async (
  options?: GetActivityReadoutOptions
): Promise<ActivityReadout> => {
  const weeks = options?.weeks ?? RECENT_WEEKS;
  const weekStarts = getWeekStarts(weeks, options?.now ?? new Date());
  const earliestWeekStart = weekStarts[0];

  const [rows, firstRow] = await Promise.all([
    db.activityEvent.findMany({
      where: {
        createdAt: {
          gte: earliestWeekStart,
        },
      },
      select: {
        id: true,
        userId: true,
        kind: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    }),
    db.activityEvent.findFirst({
      select: {
        createdAt: true,
      },
      orderBy: {
        createdAt: "asc",
      },
    }),
  ]);

  // A row whose kind this app does not write is skipped rather than counted.
  const events: ActivityEvent[] = rows
    .filter((row) => isValidActivityKind(row.kind))
    .map((row) => ({
      id: row.id,
      userId: row.userId,
      kind: row.kind as ActivityKind,
      createdAt: row.createdAt.getTime(),
    }));

  const weeksSummary = summarizeWeeks(events, weekStarts);

  return {
    currentWeek: weeksSummary[weeksSummary.length - 1],
    weeks: weeksSummary,
    recordingSince: firstRow ? firstRow.createdAt.getTime() : null,
  };
};

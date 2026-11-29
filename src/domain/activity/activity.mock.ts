import { usersMock } from "@domain/user/user.mock";
import {
  ActivityEvent,
  ActivityKind,
  RECENT_WEEKS,
  getWeekStarts,
} from "./activity";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MS_PER_HOUR = 60 * 60 * 1000;

// How many users sign in AND do work in each recent week, oldest first.
const activeUsersPerWeek = [1, 2, 2, 3, 4, 5];

// Built from the given date rather than fixed timestamps, so the mock keeps
// landing inside the recent weeks whenever the story runs.
export const getActivityEventsMock = (
  from: Date = new Date()
): ActivityEvent[] => {
  const events: ActivityEvent[] = [];
  const lastUser = usersMock[usersMock.length - 1];
  const secondToLastUser = usersMock[usersMock.length - 2];

  const add = (userId: string, kind: ActivityKind, createdAt: number) => {
    events.push({
      id: `activity-mock-${events.length + 1}`,
      userId,
      kind,
      createdAt,
    });
  };

  getWeekStarts(RECENT_WEEKS, from).forEach((weekStart, weekIndex) => {
    const start = weekStart.getTime();
    const activeCount = Math.min(
      activeUsersPerWeek[weekIndex],
      usersMock.length
    );

    for (let index = 0; index < activeCount; index += 1) {
      const user = usersMock[index];

      add(user.id, "signedIn", start + MS_PER_DAY * index);
      add(user.id, "worked", start + MS_PER_DAY * index + MS_PER_HOUR);
    }

    // One user signs in every week and never does any work, so the rule that a
    // sign-in on its own does not count stays visible in the numbers.
    add(lastUser.id, "signedIn", start + MS_PER_DAY * 2);

    // One user does work without signing in that week, so they do not count either.
    add(secondToLastUser.id, "worked", start + MS_PER_DAY * 3);
  });

  return events;
};

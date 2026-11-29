import { ActivityKind } from "@domain/activity/activity";
import { UserId } from "@domain/user/user";
import { recordActivity } from "@infrastructure/db/activity";
import { getUserSession } from "@app/session-storage/user-storage.server";

export const recordActivityForUser = async (
  userId: UserId,
  kind: ActivityKind
): Promise<void> => {
  await recordActivity({ userId, kind });
};

// For the actions that run once the session is already committed. The login
// action records its own sign-in, because the session is not readable yet.
export const recordUserActivity = async (
  request: Request,
  kind: ActivityKind
): Promise<void> => {
  const userSession = await getUserSession(request);
  const userId = userSession.getUser();

  if (!userId) return;

  await recordActivityForUser(userId, kind);
};

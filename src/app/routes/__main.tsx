import type { LoaderFunction } from "react-router";
import { data as json, redirect } from "react-router";
import { useLoaderData, useLocation } from "react-router";
import { User } from "@domain/user/user";
import { getUserSession } from "@app/session-storage/user-storage.server";
import { getUser } from "@infrastructure/db/user";
import { MainLayout } from "@app/ui/main/main.layout";

type LoaderData = {
  user: User;
};

export const loader: LoaderFunction = async ({ request }) => {
  const userSession = await getUserSession(request);
  const userId = userSession.getUser();

  if (!userId) {
    return redirect("/login");
  }

  const user = await getUser(userId);

  if (!user) {
    throw new Response("Not Found", {
      status: 404,
    });
  }

  return json<LoaderData>({
    user: user,
  });
};

const PROJECTS_PATH = "/projects";

export default function AppRoute() {
  const { user } = useLoaderData() as LoaderData;
  const { pathname } = useLocation();

  // The projects page fills the screen on its own, so it renders without the
  // app header.
  return <MainLayout user={user} showHeader={pathname !== PROJECTS_PATH} />;
}

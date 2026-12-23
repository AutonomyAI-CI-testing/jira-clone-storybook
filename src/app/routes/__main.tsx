import type { LoaderFunction } from "react-router";
import { data as json, redirect } from "react-router";
import { useLoaderData, useMatch } from "react-router";
import { User } from "@domain/user/user";
import { getUserSession } from "@app/session-storage/user-storage.server";
import { getUser } from "@infrastructure/db/user";
import { MainLayout } from "@app/ui/main/main.layout";
import { ProjectsSplashView } from "@app/ui/main/projects/projects-splash.view";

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

export default function AppRoute() {
  const { user } = useLoaderData() as LoaderData;
  const isProjectsIndex = useMatch("/projects") !== null;

  // The projects index is a standalone splash screen: it renders without the
  // app shell so the page holds nothing but the brand mark.
  if (isProjectsIndex) {
    return <ProjectsSplashView />;
  }

  return <MainLayout user={user} />;
}

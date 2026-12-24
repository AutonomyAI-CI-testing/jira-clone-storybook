import type { LoaderFunction, MetaFunction } from "react-router";
import { redirect } from "react-router";
import { getUserSession } from "@app/session-storage/user-storage.server";

export const meta: MetaFunction = () => {
  const title = "Fei";

  return [{ title }];
};

export const loader: LoaderFunction = async ({ request }) => {
  const userSession = await getUserSession(request);

  if (!userSession.getUser()) {
    return redirect("/login");
  }

  return null;
};

export default function ProjectsRoute() {
  return (
    <main className="flex h-full min-h-screen w-full items-center justify-center bg-black">
      <h1 className="font-primary-black text-8xl text-font-success">Fei</h1>
    </main>
  );
}

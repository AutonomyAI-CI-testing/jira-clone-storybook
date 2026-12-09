import { render, screen } from "@testing-library/react";
import type { LoaderFunctionArgs } from "react-router";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { getUserSession } from "@app/session-storage/user-storage.server";
import ProjectsRoute, { loader } from "./projects";

const USER_ID = "1c6855bf-9a0f-4a45-9641-7b7c7855c570";

const loaderArgs = (request: Request): LoaderFunctionArgs =>
  ({ request, params: {}, context: {} }) as LoaderFunctionArgs;

const requestWithSession = async (): Promise<Request> => {
  const request = new Request("http://localhost/projects");
  const session = await getUserSession(request);
  session.setUser(USER_ID);
  const cookie = await session.commit();

  return new Request("http://localhost/projects", {
    headers: { Cookie: cookie },
  });
};

describe("projects route", () => {
  it("loads no data for the standalone projects screen", async () => {
    const response = await loader(loaderArgs(await requestWithSession()));

    expect(response).toBeNull();
  });

  it("still redirects a visitor without a session to the login page", async () => {
    const response = (await loader(
      loaderArgs(new Request("http://localhost/projects"))
    )) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toContain("/login");
  });

  it("renders the standalone screen on /projects", () => {
    const Stub = createRoutesStub([
      { path: "/projects", Component: ProjectsRoute },
    ]);

    render(<Stub initialEntries={["/projects"]} />);

    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
  });
});

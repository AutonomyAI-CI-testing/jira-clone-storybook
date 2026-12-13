import type { LoaderFunctionArgs } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { getUserSession } from "@app/session-storage/user-storage.server";
import { userMock1 } from "@domain/user/user.mock";
import { handle, loader } from "./projects";

const projectDbMocks = vi.hoisted(() => ({
  getProjectsSummary: vi.fn(),
  deleteProject: vi.fn(),
}));

vi.mock("@infrastructure/db/project", () => projectDbMocks);

const runLoader = (request: Request) =>
  loader({ request, params: {}, context: {} } as LoaderFunctionArgs);

const signedInRequest = async (url: string): Promise<Request> => {
  const session = await getUserSession(new Request("http://localhost/"));
  session.setUser(userMock1.id);
  const [cookie] = (await session.commit()).split(";");
  return new Request(url, { headers: { Cookie: cookie } });
};

describe("projects route", () => {
  it("is marked full bleed so the main layout drops the header", () => {
    expect(handle).toEqual({ fullBleed: true });
  });

  it("loader returns no data for a signed in user and reads no project summaries", async () => {
    const data: unknown = await runLoader(
      await signedInRequest("http://localhost/projects")
    );

    expect(data).toBeNull();
    expect(projectDbMocks.getProjectsSummary).not.toHaveBeenCalled();
  });

  it("loader still sends a signed out visitor to the login page", async () => {
    const response = (await runLoader(
      new Request("http://localhost/projects")
    )) as unknown as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });
});

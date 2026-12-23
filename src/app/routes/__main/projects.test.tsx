import { beforeEach, describe, expect, it, vi } from "vitest";
import type { LoaderFunctionArgs } from "react-router";
import { getProjectsSummary } from "@infrastructure/db/project";
import { getUserSession } from "@app/session-storage/user-storage.server";
import { userMock1 } from "@domain/user/user.mock";
import { handle, loader } from "./projects";

vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
  getProjectsSummary: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: vi.fn(),
}));

const loaderArgs = (): LoaderFunctionArgs =>
  ({
    request: new Request("http://localhost:3000/projects"),
    params: {},
    context: {},
  }) as unknown as LoaderFunctionArgs;

const signedInAs = (userId: string | null): void => {
  vi.mocked(getUserSession).mockResolvedValue({
    getUser: () => userId,
  } as unknown as Awaited<ReturnType<typeof getUserSession>>);
};

describe("projects route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("asks the main layout to hide the app header", () => {
    expect(handle).toEqual({ hideHeader: true });
  });

  it("redirects a visitor with no session to the login page", async () => {
    signedInAs(null);

    const response = (await loader(loaderArgs())) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });

  it("returns no data for a signed-in user and never queries the project list", async () => {
    signedInAs(userMock1.id);

    await expect(loader(loaderArgs())).resolves.toBeNull();
    expect(getProjectsSummary).not.toHaveBeenCalled();
  });
});

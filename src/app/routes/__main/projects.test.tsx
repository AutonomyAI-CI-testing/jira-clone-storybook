import { beforeEach, describe, expect, it, vi } from "vitest";
import { loader } from "./projects";

const { getUserSessionMock } = vi.hoisted(() => ({
  getUserSessionMock: vi.fn(),
}));

// The route module pulls in the database layer, which this test never drives.
vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
}));

vi.mock("@app/session-storage/user-storage.server", () => ({
  getUserSession: getUserSessionMock,
}));

const request = new Request("http://localhost/projects");

const runLoader = () =>
  loader({ request, params: {}, context: {} } as unknown as Parameters<
    typeof loader
  >[0]);

describe("projects route loader", () => {
  beforeEach(() => {
    getUserSessionMock.mockReset();
  });

  it("sends a signed out visitor to the login page", async () => {
    getUserSessionMock.mockResolvedValue({ getUser: () => null });

    const response = (await runLoader()) as Response;

    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });

  it("does not send a signed in visitor away, and hands the screen no project data", async () => {
    getUserSessionMock.mockResolvedValue({ getUser: () => "user-1" });

    const result = (await runLoader()) as { data: unknown };

    // A redirect would come back as a Response with a Location header; a
    // signed in visitor gets the screen's data instead.
    expect(result).not.toBeInstanceOf(Response);
    expect(result.data).toBeNull();
  });
});

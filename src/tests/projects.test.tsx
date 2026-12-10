import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { withRemixStub } from "@app/stories/utils";
import { getUserSession } from "@app/session-storage/user-storage.server";
import ProjectsRoute, { loader } from "@app/routes/__main/projects";
import { ProjectsView } from "@app/ui/main/projects/projects.view";

// The projects route imports the Prisma-backed repository; the loader under test
// never reaches it, so the double keeps that module out of the jsdom run.
vi.mock("@infrastructure/db/project", () => ({
  deleteProject: vi.fn(),
}));

const PROJECTS_URL = "http://localhost/projects";

const renderProjectsPage = () => render(withRemixStub(<ProjectsView />));

const signedInRequest = async (userId: string) => {
  const session = await getUserSession(new Request(PROJECTS_URL));
  session.setUser(userId);
  const cookie = (await session.commit()).split(";")[0];

  return new Request(PROJECTS_URL, { headers: { Cookie: cookie } });
};

const loaderArgs = (request: Request) => ({
  request,
  url: new URL(request.url),
  pattern: "/projects",
  params: {},
  context: {},
});

afterEach(cleanup);

describe("ProjectsView", () => {
  it("shows only Fei, centered, large and green on a black page", () => {
    const { container } = renderProjectsPage();

    const heading = screen.getByRole("heading", { name: "Fei" });
    expect(heading.tagName).toBe("H1");
    expect(heading).toHaveClass(
      "font-primary-black",
      "text-9xl",
      "text-[var(--Green400)]"
    );

    const page = heading.parentElement as HTMLElement;
    expect(page).toHaveClass(
      "fixed",
      "inset-0",
      "flex",
      "items-center",
      "justify-center",
      "bg-black"
    );

    expect(container.textContent?.trim()).toBe("Fei");
  });

  it("shows no projects list, add-project control or page header", () => {
    renderProjectsPage();

    expect(screen.queryByText("PROJECTS")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /add project/i })
    ).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getAllByRole("heading")).toHaveLength(1);
  });
});

describe("ProjectsRoute", () => {
  it("renders the Fei page", () => {
    render(withRemixStub(<ProjectsRoute />));

    expect(screen.getByRole("heading", { name: "Fei" })).toBeInTheDocument();
  });
});

describe("projects loader", () => {
  it("returns no project data for a signed-in user", async () => {
    const request = await signedInRequest(
      "1c6855bf-9a0f-4a45-9641-7b7c7855c570"
    );

    await expect(loader(loaderArgs(request))).resolves.toBeNull();
  });

  it("redirects a signed-out user to /login", async () => {
    const result = await loader(loaderArgs(new Request(PROJECTS_URL)));

    expect(result).toBeInstanceOf(Response);
    const response = result as Response;
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/login");
  });
});

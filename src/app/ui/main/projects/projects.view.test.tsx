import "@testing-library/jest-dom/vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { expect, test } from "vitest";
import { projectsMock } from "@domain/project/project.mock";
import ProjectsRoute from "@app/routes/__main/projects";

const renderProjectsScreen = (path: string, loader?: () => unknown) => {
  const Stub = createRoutesStub([
    {
      path: "/projects",
      Component: ProjectsRoute,
      loader,
      HydrateFallback: () => <p>LOADING</p>,
      children: [
        {
          path: "new",
          Component: () => <p>CREATE PROJECT PANEL</p>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={[path]} />);
};

test("Fei screen: renders only the Fei heading, centered on a full black background", () => {
  renderProjectsScreen("/projects");

  const heading = screen.getByRole("heading", { level: 1 });
  expect(heading.textContent).toBe("Fei");
  expect(heading).toHaveClass(
    "font-primary-black",
    "text-8xl",
    "text-[#00ff00]"
  );

  const backdrop = heading.parentElement as HTMLElement;
  expect(backdrop).toHaveClass(
    "fixed",
    "inset-0",
    "flex",
    "items-center",
    "justify-center",
    "bg-black"
  );

  // "No extra text, no decorations": the page holds the heading and nothing else.
  expect(document.body.textContent).toBe("Fei");
  expect(screen.queryByRole("link")).toBeNull();
  expect(screen.queryByRole("button")).toBeNull();
});

test("Fei screen: still renders the nested route through the outlet", () => {
  renderProjectsScreen("/projects/new");

  expect(screen.getByText("CREATE PROJECT PANEL")).toBeInTheDocument();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Fei");
});

test("Fei screen: stays the only content when the route has project data", async () => {
  let loaderCalls = 0;
  renderProjectsScreen("/projects", () => {
    loaderCalls += 1;
    return { projectsSummary: projectsMock };
  });

  await waitFor(() => expect(loaderCalls).toBe(1));
  expect((await screen.findByRole("heading", { level: 1 })).textContent).toBe(
    "Fei"
  );
  expect(document.body.textContent).toBe("Fei");
});

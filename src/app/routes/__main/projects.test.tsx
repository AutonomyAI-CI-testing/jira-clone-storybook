import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { createRoutesStub } from "react-router";
import {
  ProjectSummary,
  projectToProjectSummary,
} from "@domain/project/project";
import { projectsMock } from "@domain/project/project.mock";
import ProjectsRoute from "./projects";

const projectsSummary: ProjectSummary[] = projectsMock.map(
  projectToProjectSummary
);

const renderProjectsRoute = (initialEntry: string) => {
  const Stub = createRoutesStub([
    {
      path: "/projects",
      Component: ProjectsRoute,
      loader: () => ({ projectsSummary }),
      children: [
        {
          path: "new",
          Component: () => <p>New project panel</p>,
        },
      ],
    },
  ]);

  return render(<Stub initialEntries={[initialEntry]} />);
};

describe("ProjectsRoute", () => {
  it("replaces the project list with the Fei page at /projects", async () => {
    renderProjectsRoute("/projects");

    expect(await screen.findByRole("heading", { level: 1 })).toHaveTextContent(
      /^Fei$/
    );
    expect(screen.queryByText("PROJECTS")).not.toBeInTheDocument();
    expect(screen.queryByText(projectsMock[0].name)).not.toBeInTheDocument();
  });

  it("still renders the project list at /projects/new", async () => {
    renderProjectsRoute("/projects/new");

    expect(
      await screen.findByRole("heading", { level: 1, name: "PROJECTS" })
    ).toBeInTheDocument();
    expect(screen.getByText(projectsMock[0].name)).toBeInTheDocument();
    expect(screen.queryByText("Fei")).not.toBeInTheDocument();
  });
});

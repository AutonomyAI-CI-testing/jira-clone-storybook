import { ProjectsView } from "@app/ui/main/projects/projects.view";

/**
 * `/projects` paints the whole viewport, so the shared header is left out of it
 * (see `MainLayout`). Routes nested under `/projects`, such as `/projects/new`,
 * do not declare this and keep the header.
 */
export const handle = { fullBleed: true };

export default function ProjectsIndexRoute() {
  return <ProjectsView />;
}

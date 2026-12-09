import { ProjectsView } from "@app/ui/main/projects/projects.view";
import type { RouteHandle } from "@app/ui/main/main.layout";

export const handle: RouteHandle = { hideHeader: true };

export default function ProjectsIndexRoute() {
  return <ProjectsView />;
}

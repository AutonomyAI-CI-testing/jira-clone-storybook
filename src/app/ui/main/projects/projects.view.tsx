import { ProjectSummary } from "@domain/project/project";

// The projects page is a single black surface showing the "Fei" wordmark and
// nothing else. It is fixed to the viewport so it fills the page whatever
// layout it is mounted in. The loaded projects are deliberately not rendered.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const ProjectsView = (_props: ProjectsViewProps): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex bg-black flex-center">
      <h1 className="font-primary-black text-9xl text-font-success">Fei</h1>
    </div>
  );
};

interface ProjectsViewProps {
  projectsSummary: ProjectSummary[];
}

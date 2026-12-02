import { ProjectSummary } from "@domain/project/project";

export const ProjectsView = ({
  projectsSummary,
}: ProjectsViewProps): JSX.Element => {
  // This page renders a single splash, so the projects data is deliberately not rendered.
  void projectsSummary;

  return (
    <div className="fixed inset-0 z-20 grid place-items-center bg-black">
      <h1 className="font-primary-black text-5xl text-icon-accent-green">
        Fei
      </h1>
    </div>
  );
};

interface ProjectsViewProps {
  projectsSummary: ProjectSummary[];
}

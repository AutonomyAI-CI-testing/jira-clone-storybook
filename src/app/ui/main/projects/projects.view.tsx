import { ProjectSummary } from "@domain/project/project";

/**
 * The projects route is a full-screen splash: a black page with the word "Fei"
 * centred in large green type. It covers the app header, so nothing else is on
 * screen. The route still passes the loader's project summary (and its story
 * still passes one too), but this page renders none of it.
 */
export const ProjectsView = (props: ProjectsViewProps): JSX.Element => {
  void props;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <span className="font-primary-black text-9xl leading-none text-[#00ff00]">
        Fei
      </span>
    </div>
  );
};

interface ProjectsViewProps {
  projectsSummary: ProjectSummary[];
}

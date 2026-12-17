import { Outlet } from "react-router";
import { ProjectSummary } from "@domain/project/project";

/**
 * The projects route is a full-screen splash: a black page with the word "Fei"
 * centred in large green type, covering the app header so nothing else shows.
 * The loader's project summary is still passed in (and by the route's stories),
 * so the prop stays in the signature even though the page renders none of it.
 * The outlet stays mounted so the route's nested panels keep rendering.
 */
export const ProjectsView = (props: ProjectsViewProps): JSX.Element => {
  void props;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <span className="font-primary-black text-9xl leading-none text-[#00ff00]">
          Fei
        </span>
      </div>
      <Outlet />
    </>
  );
};

interface ProjectsViewProps {
  projectsSummary: ProjectSummary[];
}

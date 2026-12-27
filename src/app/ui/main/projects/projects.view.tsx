import { useEffect } from "react";
import type { ProjectSummary } from "@domain/project/project";

/* The projects list is intentionally not rendered here any more: this page is a
   plain black screen showing only "Fei". The props contract is kept so the route
   and its stories stay unchanged. */
/* eslint-disable-next-line @typescript-eslint/no-unused-vars */
export const ProjectsView = (_props: ProjectsViewProps): JSX.Element => {
  // The screen covers the whole viewport, so the app chrome behind it must not
  // stay reachable by keyboard while this page is shown.
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    header.setAttribute("inert", "");

    return () => header.removeAttribute("inert");
  }, []);

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-[10rem] leading-none text-[#00ff00]">
        Fei
      </h1>
    </div>
  );
};

interface ProjectsViewProps {
  projectsSummary: ProjectSummary[];
}

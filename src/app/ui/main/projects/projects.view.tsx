import { useOutlet } from "react-router";

/**
 * The projects page is a full-screen black panel with the word "Fei"
 * centered. The two colors are literals on purpose: this page has to look
 * the same in every theme. The green is the palette's Green400.
 */
export const ProjectsView = (): JSX.Element => {
  const outlet = useOutlet();

  // Nested routes (e.g. /projects/new) render over the usual app surface.
  if (outlet) return <div className="flex-1">{outlet}</div>;

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black">
      <h1 className="font-primary-black text-[8rem] leading-none text-[#4bce97]">
        Fei
      </h1>
    </div>
  );
};

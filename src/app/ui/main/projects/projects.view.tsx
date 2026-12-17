import { useOutlet } from "react-router";

/**
 * The projects page is a full-screen black panel with the word "Fei"
 * centered. The two colors are literals on purpose: this page has to look
 * the same in every theme.
 */
export const ProjectsView = (): JSX.Element => {
  const outlet = useOutlet();

  // Nested routes (e.g. /projects/new) keep the layout they had.
  if (outlet) return <div className="p-6">{outlet}</div>;

  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-black">
      <h1 className="font-primary-black text-[8rem] leading-none text-[#ff0000]">
        Fei
      </h1>
    </div>
  );
};

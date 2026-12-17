import { useOutlet } from "react-router";

/**
 * The projects page is a plain black screen with the "Fei" wordmark centered
 * on it, and nothing else.
 *
 * Routes nested under this one (e.g. /projects/new) still render through the
 * outlet, so only the index itself is replaced.
 *
 * Colors: the theme declares no black, so the background is a literal black;
 * the wordmark uses the palette's Green500 so it keeps the same green in every
 * theme.
 */
export const ProjectsView = (): JSX.Element => {
  const outlet = useOutlet();

  if (outlet) return <>{outlet}</>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-[length:clamp(3rem,15vw,12rem)] leading-none text-[color:var(--Green500)]">
        Fei
      </h1>
    </div>
  );
};

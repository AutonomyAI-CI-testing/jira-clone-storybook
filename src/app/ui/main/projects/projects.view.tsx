/**
 * The projects page is deliberately a bare poster: a black surface with the
 * product name centred in the repo's green. It sits outside the semantic theme
 * tokens on purpose — it has to look the same in all five themes — so it paints
 * the whole viewport and covers the app chrome.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="flex flex-center fixed inset-0 z-50 bg-black">
      <h1 className="font-primary-black text-[clamp(4rem,18vmin,14rem)] leading-none text-[color:var(--Green600)]">
        Fei
      </h1>
    </div>
  );
};

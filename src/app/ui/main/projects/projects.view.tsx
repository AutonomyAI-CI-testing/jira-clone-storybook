export const ProjectsView = (): JSX.Element => {
  // Deliberate one-off screen: plain black, one word, plain green. The token
  // layer has no black and no plain green (its greens are success-state roles),
  // so these two values are literals on purpose.
  return (
    <div className="flex min-h-dvh flex-1 items-center justify-center bg-black">
      <h1 className="font-primary-black text-[12rem] leading-none text-[#00ff00]">
        Fei
      </h1>
    </div>
  );
};

export const ProjectsView = (): JSX.Element => {
  // Deliberate one-off screen: plain black, one word, plain red. The token
  // layer has no black and no plain red (its reds are error-state roles), so
  // these two values are literals on purpose.
  return (
    <div className="flex min-h-dvh flex-1 items-center justify-center bg-black">
      <h1 className="font-primary-black text-[12rem] leading-none text-[#ff0000]">
        Fei
      </h1>
    </div>
  );
};

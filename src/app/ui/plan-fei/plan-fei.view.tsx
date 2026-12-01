export const PlanFeiView = (): JSX.Element => {
  return (
    <div className="flex h-full flex-col items-center overflow-hidden">
      <h1 className="mt-[10vh] shrink-0 font-primary-black text-5xl text-font">
        Plan fei
      </h1>
      <img
        src="/images/plan-fei.png"
        alt=""
        aria-hidden="true"
        className="mt-auto h-[70vh] min-h-0 w-auto object-contain object-bottom"
      />
    </div>
  );
};

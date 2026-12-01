export const PlanFeiView = (): JSX.Element => {
  return (
    <div className="relative h-full overflow-hidden">
      <img
        src="/images/plan-fei.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 m-auto h-full w-auto max-w-none"
      />
      <h1 className="absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 rounded bg-elevation-surface-overlay px-6 py-2 font-primary-black text-5xl text-font shadow-md">
        Plan fei
      </h1>
    </div>
  );
};

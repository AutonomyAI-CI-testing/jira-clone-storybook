export const PlanFeiView = () => {
  return (
    <div className="relative h-full overflow-hidden">
      <img
        src="/images/wizard-robot.png"
        alt="A robot in a starry wizard hat holding a wand"
        className="absolute inset-0 m-auto h-full w-auto max-w-none"
      />
      <h1 className="absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 rounded bg-elevation-surface-overlay px-6 py-3 font-primary-black text-4xl text-font shadow-md">
        <span className="text-font-danger">Plan</span> fei
      </h1>
    </div>
  );
};

export const BuildFeiView = () => {
  return (
    <div className="relative h-full overflow-hidden">
      <img
        src="/images/fei-wizard.png"
        alt="A smiling robot mascot wearing a starry wizard hat and holding a wand"
        className="absolute inset-0 m-auto h-full w-auto max-w-none"
      />
      <h1 className="absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 rounded bg-elevation-surface-overlay px-6 py-2 font-primary-black text-5xl text-font shadow-md">
        Build Fei
      </h1>
    </div>
  );
};

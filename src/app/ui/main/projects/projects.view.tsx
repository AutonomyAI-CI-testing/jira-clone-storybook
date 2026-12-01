export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Icon accent roles are the repo's vivid colours; --color-font-success
          resolves to a dark green in the light theme, unreadable on black. */}
      <h1 className="font-primary-black text-7xl text-icon-accent-green">Fei</h1>
    </div>
  );
};

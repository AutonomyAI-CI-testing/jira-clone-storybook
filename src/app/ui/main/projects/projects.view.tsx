export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      {/* Danger red is the repo's red; the icon role is used because
          --color-font-danger resolves to a dark maroon in the light theme,
          which is unreadable on a black ground. */}
      <h1 className="font-primary-black text-7xl text-icon-danger">Fei</h1>
    </div>
  );
};

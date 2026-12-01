/**
 * Deliberate one-off splash screen. The design system defines no black surface
 * or red text token, so this paints Tailwind's `black` and the repo's own
 * `--Red600` palette value directly instead of a semantic `--color-*` role.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-[var(--Red600)]">Fei</h1>
    </div>
  );
};

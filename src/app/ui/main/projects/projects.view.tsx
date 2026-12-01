/**
 * Deliberate one-off splash screen. The design system defines no black surface
 * token, and its green role (`--color-font-success`) is a dark green meant for
 * light surfaces, so this paints Tailwind's `black` and the repo's own
 * `--Green600` palette value directly instead of a semantic `--color-*` role.
 */
export const ProjectsView = (): JSX.Element => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1 className="font-primary-black text-5xl text-[var(--Green600)]">Fei</h1>
    </div>
  );
};

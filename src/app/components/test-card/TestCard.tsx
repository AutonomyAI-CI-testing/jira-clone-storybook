/**
 * A self-contained, dark-themed "UI magician Agent" panel reproduced from the
 * Figma frame "Test Page - Simple (FOR TESTING)".
 *
 * Layout is Tailwind; the dark palette is read from the repo's declared design
 * tokens (`--DarkNeutral*`, `--Neutral500`, `--Orange800`) rather than raw hex,
 * so the card stays consistent with the rest of the design system.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[var(--DarkNeutral100)] p-5 font-primary text-[var(--DarkNeutral900)]"
    >
      {/* Card header */}
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-primary-bold text-sm">UI magician Agent</h2>
        <SettingsIcon />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-4 flex items-center gap-2">
        <ChevronUpIcon className="text-[var(--DarkNeutral700)]" />
        <span className="truncate font-primary-light text-2xs text-[var(--DarkNeutral700)]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <section className="mt-16">
        <div className="flex items-center gap-2">
          <ChevronUpIcon className="text-[var(--DarkNeutral900)]" />
          <h3 className="font-primary-bold text-sm">Add New Design</h3>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <label
            htmlFor="test-card-personal-access-token"
            className="font-primary-light text-2xs text-[var(--DarkNeutral800)]"
          >
            Personal Access Token
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-personal-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-4 font-primary-light text-2xs text-[var(--DarkNeutral600)] placeholder:text-[var(--DarkNeutral600)]"
        />

        <div className="mt-3 flex items-center gap-2">
          <label
            htmlFor="test-card-design-url"
            className="font-primary-light text-2xs text-[var(--DarkNeutral800)]"
          >
            Design URL
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-9 w-full border-2 border-[var(--Neutral500)] bg-[var(--DarkNeutral200)] px-4 font-primary-light text-2xs text-[var(--DarkNeutral600)] placeholder:text-[var(--DarkNeutral600)]"
        />

        <div className="mt-5 flex justify-center gap-4">
          <button
            type="button"
            className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-light text-2xs text-[var(--DarkNeutral600)]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-light text-2xs text-[var(--DarkNeutral600)]"
          >
            Prepare
          </button>
        </div>
      </section>

      {/* Recent Breakdowns */}
      <h3 className="mt-12 font-primary-bold text-sm">Recent Breakdowns</h3>
    </div>
  );
};

const SettingsIcon = (): JSX.Element => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[var(--DarkNeutral800)]"
  >
    <circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68h.08A1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.32 9v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
  </svg>
);

const ChevronUpIcon = ({
  className = "",
}: {
  className?: string;
}): JSX.Element => (
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path
      d="M5 16l7-7 7 7"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[var(--DarkNeutral700)]"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 11.2v5.3"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="12" cy="7.9" r="1.1" fill="currentColor" />
  </svg>
);

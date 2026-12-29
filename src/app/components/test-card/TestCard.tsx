/**
 * TestCard — a static rendering of the "UI magician Agent" settings panel
 * from the Figma "Test Page - Simple" frame.
 *
 * Smoke test only: self-contained, no props, no state, no event handlers.
 * Colours are referenced through the palette variables declared in
 * `src/app/styles/app.css` so no raw hex lands in the component.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[var(--DarkNeutral300)] p-5 font-primary text-xs text-[var(--DarkNeutral800)]"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-sm text-[var(--DarkNeutral900)]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUpIcon className="w-2 shrink-0" />
        <span className="truncate">From entire frame to a singl...</span>
      </div>

      <div className="mt-[88px] flex items-center gap-2">
        <ChevronUpIcon className="w-3 shrink-0" />
        <span className="font-primary-bold text-sm text-[var(--DarkNeutral900)]">
          Add New Design
        </span>
      </div>

      <div className="mt-10">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-access-token"
            className="text-[var(--DarkNeutral700)]"
          >
            Personal Access Token
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-access-token"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[var(--DarkNeutral600)] bg-[var(--DarkNeutral200)] px-[19px] text-[var(--DarkNeutral800)] placeholder:text-[var(--DarkNeutral600)]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-design-url"
            className="text-[var(--DarkNeutral700)]"
          >
            Design URL
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-design-url"
          readOnly
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-9 w-full border-2 border-[var(--DarkNeutral600)] bg-[var(--DarkNeutral200)] px-[18px] text-[var(--DarkNeutral800)] placeholder:text-[var(--DarkNeutral600)]"
        />
      </div>

      <div className="ml-6 mt-[22px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[var(--Orange800)] text-[var(--DarkNeutral600)]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[var(--Orange800)] text-[var(--DarkNeutral600)]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-12 font-primary-bold text-sm text-[var(--DarkNeutral800)]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const GearIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-[14px] shrink-0 text-[var(--DarkNeutral700)]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 12 8"
    className={`${className} text-[var(--DarkNeutral800)]`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 7 6 1l5 6" />
  </svg>
);

const InfoIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-[15px] w-[15px] shrink-0 text-[var(--DarkNeutral700)]"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);

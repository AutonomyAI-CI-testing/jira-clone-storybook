// Smoke-test component built from a Figma frame. It is deliberately
// self-contained: no props, no state, no data. The two fields are static
// markup, so the buttons and inputs are not wired to anything yet.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] rounded bg-elevation-surface-sunken px-5 py-5 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-xs text-font-subtle">
          UI magician Agent
        </h2>
        <GearIcon />
      </div>

      <div className="mt-5 flex items-center gap-2">
        <ChevronIcon width={10} height={6} />
        <span className="truncate font-primary-light text-2xs text-font-subtlest">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-8 flex items-center gap-2">
        <ChevronIcon width={13} height={8} />
        <h3 className="font-primary-bold text-xs text-font-subtle">
          Add New Design
        </h3>
      </div>

      <div className="mt-4">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-token"
            className="font-primary-light text-2xs text-font-subtlest"
          >
            Personal Access Token
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-2 h-9 w-full rounded bg-background-input px-3 font-primary-light text-2xs text-font outline outline-2 outline-border-input placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-design-url"
            className="font-primary-light text-2xs text-font-subtlest"
          >
            Design URL
          </label>
          <InfoIcon />
        </div>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-2 h-9 w-full rounded bg-background-input px-3 font-primary-light text-2xs text-font outline outline-2 outline-border-input placeholder:text-font-subtlest"
        />
      </div>

      <div className="mt-6 flex gap-4 pl-6">
        <button
          type="button"
          className="h-9 w-[85px] rounded bg-background-brand-bold font-primary text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-9 w-[85px] rounded bg-background-brand-bold font-primary text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
        >
          Prepare
        </button>
      </div>

      <p className="mt-10 font-primary-bold text-xs text-font-subtle">
        Recent Breakdowns
      </p>
    </div>
  );
};

const ChevronIcon = ({
  width,
  height,
}: {
  width: number;
  height: number;
}): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox="0 0 12 8"
      fill="none"
      className="shrink-0 text-icon-subtle"
    >
      <path
        d="M1 6.5L6 1.5L11 6.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const InfoIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      width={15}
      height={15}
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0 text-icon-subtle"
    >
      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 7V11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="8" cy="4.75" r="0.9" fill="currentColor" />
    </svg>
  );
};

const GearIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-icon-subtle"
    >
      <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 2.5l1.4 2.2 2.6-.5.4 2.6 2.4 1.1-1.3 2.3 1.3 2.3-2.4 1.1-.4 2.6-2.6-.5L12 21.5l-1.4-2.2-2.6.5-.4-2.6-2.4-1.1L6.5 12 5.2 9.7l2.4-1.1.4-2.6 2.6.5L12 2.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};

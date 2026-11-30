const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    strokeLinecap="round"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7" cy="8" r="4.2" />
    <circle cx="7" cy="8" r="1.7" />
    <path d="M11.2 8h2.2M7 12.2v2.2M2.8 8H.6M7 3.8V1.6M9.97 10.97l1.56 1.56M4.03 10.97l-1.56 1.56M9.97 5.03l1.56-1.56M4.03 5.03 2.47 3.47" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className?: string }): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.4" />
    <path d="M7.5 6.8v3.9" strokeLinecap="round" />
    <circle cx="7.5" cy="4.5" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

const FIELD_CLASS =
  "mt-3 h-9 w-full rounded border border-border-bold bg-background-input px-3 text-2xs text-font placeholder:text-font-subtlest";

const BUTTON_CLASS =
  "h-10 w-[87px] cursor-pointer rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-font-subtlest hover:bg-[var(--Orange700)] active:bg-[var(--Orange900)]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark min-h-[508px] w-[254px] bg-elevation-surface-sunken p-5 font-primary text-font"
  >
    <div className="flex items-start justify-between gap-4">
      <h2 className="font-primary-bold text-xs">UI magician Agent</h2>
      <span className="text-icon">
        <GearIcon />
      </span>
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtlest">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0" />
      <span className="min-w-0 truncate text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-icon" />
      <h3 className="font-primary-bold text-xs">Add New Design</h3>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <label
        htmlFor="testElem-personal-access-token"
        className="text-2xs text-font-subtle"
      >
        Personal Access Token
      </label>
      <span className="text-font-subtle">
        <InfoIcon />
      </span>
    </div>
    <input
      id="testElem-personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      autoComplete="off"
      className={FIELD_CLASS}
    />

    <div className="mt-3 flex items-center gap-2">
      <label
        htmlFor="testElem-design-url"
        className="text-2xs text-font-subtle"
      >
        Design URL
      </label>
      <span className="text-font-subtle">
        <InfoIcon />
      </span>
    </div>
    <input
      id="testElem-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      autoComplete="off"
      className={FIELD_CLASS}
    />

    <div className="mt-5 flex justify-end gap-4">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h3 className="mt-12 font-primary-bold text-xs">Recent Breakdowns</h3>
  </div>
);

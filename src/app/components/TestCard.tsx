export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs">UI magician Agent</span>
      <GearIcon className="h-4 w-3.5" />
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtle">
      <ChevronUpIcon className="h-[5px] w-2" />
      <span className="text-2xs">From entire frame to a singl...</span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <ChevronUpIcon className="h-2 w-3" />
      <span className="text-xs">Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-2 text-font-subtle">
      <label className="text-2xs" htmlFor="test-card-access-token">
        Personal Access Token
      </label>
      <InfoIcon className="h-[15px] w-[15px]" />
    </div>

    <input
      className="mt-3 h-9 w-full border border-border-bold bg-background-input px-4 text-2xs text-font placeholder:text-font-subtlest"
      id="test-card-access-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
      type="text"
    />

    <div className="mt-3 flex items-center gap-2 text-font-subtle">
      <label className="text-2xs" htmlFor="test-card-design-url">
        Design URL
      </label>
      <InfoIcon className="h-[15px] w-[15px]" />
    </div>

    <input
      className="mt-3 h-9 w-full border-2 border-border-bold bg-background-input px-4 text-2xs text-font placeholder:text-font-subtlest"
      id="test-card-design-url"
      placeholder="https://www.figma.com/file/:"
      type="text"
    />

    <div className="mt-6 flex gap-4 pl-6">
      <button
        className="h-9 w-[85px] rounded bg-[var(--Orange800)] text-2xs text-font-inverse"
        type="button"
      >
        Awesome
      </button>
      <button
        className="h-9 w-[85px] rounded bg-[var(--Orange800)] text-2xs text-font-inverse"
        type="button"
      >
        Prepare
      </button>
    </div>

    <span className="mt-12 text-xs">Recent Breakdowns</span>
  </div>
);

const GearIcon = ({ className = "" }: IconProps): JSX.Element => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className = "" }: IconProps): JSX.Element => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 12 8"
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = ({ className = "" }: IconProps): JSX.Element => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    viewBox="0 0 16 16"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.5" strokeWidth={1.2} />
    <path d="M8 7.5v4M8 5v.5" strokeWidth={1.4} />
  </svg>
);

interface IconProps {
  className?: string;
}

/**
 * Smoke test component: a static rendering of the "UI magician Agent" panel
 * from the attached Figma frame. Self-contained — no props, no state, no data.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-[#0d0d0d] p-6 font-primary text-[#e8e8e8]"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-[22px]">UI magician Agent</h1>
      <button
        type="button"
        aria-label="Settings"
        className="flex-center rounded p-0.5 transition-colors duration-100 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8e8e8]"
      >
        <GearIcon />
      </button>
    </div>

    <div className="mt-6 flex items-center gap-3">
      <ChevronUpIcon />
      <span className="truncate text-[16px] text-[#9a9a9a]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-16 flex items-center gap-3">
      <ChevronUpIcon />
      <h2 className="font-primary-bold text-[20px]">Add New Design</h2>
    </div>

    <div className="mt-8">
      <div className="flex items-center gap-3">
        <label htmlFor="test-card-token" className="text-[16px] text-[#c9c9c9]">
          Personal Access Token
        </label>
        <InfoIcon label="What a personal access token is" />
      </div>
      <input
        id="test-card-token"
        name="token"
        type="text"
        autoComplete="off"
        spellCheck={false}
        placeholder="figd_xxxxxxxxxxxxxxxxx"
        className="mt-3 w-full rounded-[4px] border border-[#5a5a5a] bg-[#1a1a1a] px-4 py-4 text-[16px] text-[#e8e8e8] outline-none placeholder:text-[#9a9a9a] focus:border-[#e8e8e8]"
      />
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-3">
        <label htmlFor="test-card-url" className="text-[16px] text-[#c9c9c9]">
          Design URL
        </label>
        <InfoIcon label="Which Figma URL to paste" />
      </div>
      <input
        id="test-card-url"
        name="url"
        type="url"
        autoComplete="off"
        spellCheck={false}
        placeholder="https://www.figma.com/file/"
        className="mt-3 w-full rounded-[4px] border border-[#5a5a5a] bg-[#1a1a1a] px-4 py-4 text-[16px] text-[#e8e8e8] outline-none placeholder:text-[#9a9a9a] focus:border-[#e8e8e8]"
      />
    </div>

    <div className="mt-10 flex gap-8">
      <button
        type="button"
        className="rounded-[6px] bg-[#b3431f] px-8 py-4 text-[16px] transition-colors duration-100 hover:bg-[#9c3a1a] active:bg-[#87321a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8e8e8]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="rounded-[6px] bg-[#b3431f] px-8 py-4 text-[16px] transition-colors duration-100 hover:bg-[#9c3a1a] active:bg-[#87321a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8e8e8]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-24 font-primary-bold text-[22px]">Recent Breakdowns</h2>
  </div>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

const ChevronUpIcon = (): JSX.Element => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="m6 15 6-6 6 6" />
  </svg>
);

const InfoIcon = ({ label }: InfoIconProps): JSX.Element => (
  <span role="img" aria-label={label} title={label} className="flex">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  </span>
);

interface InfoIconProps {
  label: string;
}

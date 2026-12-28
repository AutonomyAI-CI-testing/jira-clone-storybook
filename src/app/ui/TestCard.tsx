/**
 * Smoke-test component: a static reproduction of the "UI magician Agent" Figma
 * frame. Self-contained, takes no props, and is not wired into the app — it
 * exists so the design-to-component path can be verified end to end.
 *
 * Values are the frame's own literals (see the task plan), not the app's
 * semantic tokens: the frame is a dark panel with orange buttons, which the
 * token vocabulary cannot express.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] min-h-[508px] flex-col overflow-auto bg-[#000000] px-5 pt-5 font-['Inter',sans-serif]"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Open settings"
        className="flex h-4 w-[14px] items-center justify-center text-[#b5b5b5]"
      >
        <SettingsIcon />
      </button>
    </div>

    {/* Collapsible row */}
    <div className="mt-[17px] flex items-center gap-[9px]">
      <ChevronIcon className="h-[5px] w-2 text-[#8b9291]" />
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-[5px]">
      <ChevronIcon className="h-2 w-3 text-[#b2b2b1]" />
      <h3 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px] flex items-center justify-between">
      <label
        htmlFor="testElem-token"
        className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <InfoIcon className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </div>
    <input
      id="testElem-token"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] font-semibold leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    {/* Design URL */}
    <div className="mt-[11px] flex items-center gap-[15px]">
      <label
        htmlFor="testElem-url"
        className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <InfoIcon className="h-[15px] w-[15px] text-[#a3a3a2]" />
    </div>
    <input
      id="testElem-url"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] font-semibold leading-[12.71px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    {/* Actions */}
    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h3 className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const ChevronIcon = ({ className }: { className: string }): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = ({ className }: { className: string }): JSX.Element => (
  <svg viewBox="0 0 15 15" aria-hidden="true" className={className}>
    <circle
      cx="7.5"
      cy="7.5"
      r="6.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <circle cx="7.5" cy="4.4" r="0.9" fill="currentColor" />
    <path
      d="M7.5 6.9v4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const SettingsIcon = (): JSX.Element => (
  <svg
    viewBox="0 0 14 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
    aria-hidden="true"
    className="h-4 w-[14px]"
  >
    <circle cx="7" cy="8" r="2.6" />
    <path d="M7 1v2.2M7 12.8V15M1.4 4.5l1.9 1.1M10.7 10.4l1.9 1.1M1.4 11.5l1.9-1.1M10.7 5.6l1.9-1.1" />
  </svg>
);

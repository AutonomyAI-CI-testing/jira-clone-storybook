// Smoke-test component: the "UI magician Agent" panel from the attached Figma
// frame. Self-contained and prop-free on purpose — it exists to prove a frame
// renders as a React component, not to join the design system. Its colours are
// the frame's own literals: every nearest semantic token is a visibly different
// shade, so a token swap would move the panel off the design rather than onto it.

const ChevronUp = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M1 7L6 1L11 7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoCircle = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1" />
    <circle cx="7.5" cy="4.4" r="0.9" fill="currentColor" />
    <rect x="6.6" y="6.4" width="1.8" height="5" rx="0.9" fill="currentColor" />
  </svg>
);

const GearIcon = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-[20px] py-[20px]"
  >
    <div className="flex items-center justify-between">
      <h1 className="text-[13.5px] leading-[1.2] text-[#B5B5B5]">
        UI magician Agent
      </h1>
      <GearIcon className="h-[16px] w-[14px] shrink-0 text-[#B5B5B5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUp className="h-[5px] w-[8px] shrink-0 text-[#8B9291]" />
      <p className="min-w-0 truncate text-[11.5px] leading-[1.2] text-[#8B9291]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[75px] flex items-center gap-[5px]">
      <ChevronUp className="h-[8px] w-[12px] shrink-0 text-[#B2B2B1]" />
      <h2 className="text-[13.5px] leading-[1.2] text-[#B2B2B1]">
        Add New Design
      </h2>
    </div>

    <div className="mt-[28px]">
      <div className="flex items-center gap-[10px]">
        <label
          htmlFor="test-card-access-token"
          className="text-[11.5px] leading-[1.2] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <InfoCircle className="h-[15px] w-[15px] shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        id="test-card-access-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[36px] w-[211px] border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] text-[#B5B5B5] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <div className="flex items-center gap-[10px]">
        <label
          htmlFor="test-card-design-url"
          className="text-[11.5px] leading-[1.2] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <InfoCircle className="h-[15px] w-[15px] shrink-0 text-[#A3A3A2]" />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] text-[#B5B5B5] placeholder:text-[#71726E]"
      />
    </div>

    <div className="mt-[21px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] bg-[#843A17] text-[11.5px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] bg-[#843A17] text-[11.5px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[48px] text-[13.5px] leading-[1.2] text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);

/**
 * Smoke-test component: a self-contained reproduction of the "UI magician
 * Agent" Figma frame attached to this task. Takes no props.
 */

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    className="h-4 w-[14px] shrink-0"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M19.14 12.94c.04-.31.06-.62.06-.94s-.02-.63-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.63l-1.92-3.32a.49.49 0 0 0-.6-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54A.48.48 0 0 0 13.9 2h-3.8a.48.48 0 0 0-.48.41l-.36 2.54c-.58.24-1.12.56-1.62.94l-2.39-.96a.49.49 0 0 0-.6.22L2.73 8.47a.49.49 0 0 0 .12.63l2.03 1.58c-.05.31-.07.63-.07.94s.02.63.07.94l-2.03 1.58a.49.49 0 0 0-.12.63l1.92 3.32c.12.21.38.3.6.22l2.39-.96c.5.38 1.04.7 1.62.94l.36 2.54c.04.24.24.41.48.41h3.8c.24 0 .44-.17.48-.41l.36-2.54c.58-.24 1.12-.56 1.62-.94l2.39.96c.22.08.48-.01.6-.22l1.92-3.32a.49.49 0 0 0-.12-.63l-2.03-1.58ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
  >
    <circle cx="12" cy="12" r="9.5" />
    <path d="M12 11v6" strokeLinecap="round" />
    <circle cx="12" cy="7.6" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

interface ChevronProps {
  className?: string;
}

const ChevronUp = ({ className }: ChevronProps): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 5.2 6 1l5 4.2" />
  </svg>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 py-5 font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon />
    </div>

    <div className="mt-[26px] flex items-center gap-2">
      <ChevronUp className="h-[5px] w-2 shrink-0" />
      <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[80px] flex items-center gap-2">
      <ChevronUp className="h-2 w-3 shrink-0" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-6 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-token"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-url"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-6 ml-6 flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

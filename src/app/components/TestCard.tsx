// Smoke-test component: reproduces the "UI magician Agent" Figma frame as a
// single self-contained card. It takes no props, holds no state and does
// nothing on interaction. The Figma hex values are used deliberately here
// instead of the app's semantic tokens, because this file only has to match
// the reference frame; nothing in the app renders it.

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    className="shrink-0 text-[#B5B5B5]"
    fill="none"
    height="16"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.8"
    viewBox="0 0 24 24"
    width="14"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.36.4.66.73.87H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="15"
    viewBox="0 0 16 16"
    width="15"
  >
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.2v4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
    />
    <circle cx="8" cy="4.7" fill="currentColor" r="0.9" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    height="8"
    viewBox="0 0 12 8"
    width="12"
  >
    <path
      d="M1.2 6.8 6 1.6l4.8 5.2"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
    />
  </svg>
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] p-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]"
    >
      <div className="flex items-start justify-between">
        <span>UI magician Agent</span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUpIcon className="shrink-0 text-[#8B9291]" />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUpIcon className="shrink-0 text-[#B2B2B1]" />
        <span className="text-[#B2B2B1]">Add New Design</span>
      </div>

      <label className="mt-[28px] block">
        <span className="flex items-center gap-3.5 text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
          Personal Access Token
          <InfoIcon className="shrink-0 text-[#A4A4A3]" />
        </span>
        <input
          className="mt-[12px] h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-5 text-[11.5px] leading-[13.92px] text-[#A4A4A3] placeholder:text-[#737470] focus:outline-none"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          readOnly
          type="text"
        />
      </label>

      <label className="mt-[11px] block">
        <span className="flex items-center gap-3.5 text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
          Design URL
          <InfoIcon className="shrink-0 text-[#A3A3A2]" />
        </span>
        <input
          className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#A3A3A2] placeholder:text-[#71726E] focus:outline-none"
          placeholder="https://www.figma.com/file/:"
          readOnly
          type="text"
        />
      </label>

      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          type="button"
        >
          Awesome
        </button>
        <button
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          type="button"
        >
          Prepare
        </button>
      </div>

      <p className="mt-[46px] text-[#B0B0B0]">Recent Breakdowns</p>
    </div>
  );
};

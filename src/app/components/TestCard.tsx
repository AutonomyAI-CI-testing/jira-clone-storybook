// Card built from the "UI magician Agent" Figma frame.
//
// Colours, sizes and spacing are the frame's own literal values rather than the
// semantic tokens in tailwind.config.js, on purpose: the frame's palette (black
// panel, #272822 fields, #843a17 buttons) has no equivalent in the token set, and
// the nearest declared values are raw palette ramps that components must not use.
// The card is therefore deliberately not themeable, and uses Inter (not the
// repo's CircularStd families) to match the frame's type.

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-semibold text-[#b5b5b5] [font-family:Inter,system-ui,sans-serif]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Open settings"
          className="text-[#b5b5b5] transition-opacity hover:opacity-80"
        >
          <GearIcon />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <ChevronUpIcon width={10} height={6} />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <ChevronUpIcon width={12} height={8} />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px]">
        <div className="flex items-center gap-2">
          <label
            htmlFor="personal-access-token"
            className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <InfoIcon />
        </div>
        <input
          id="personal-access-token"
          name="personalAccessToken"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[10px] h-[39px] w-full rounded-none border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#e8e8e8] placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-[10px]">
        <div className="flex items-center gap-2">
          <label
            htmlFor="design-url"
            className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <InfoIcon />
        </div>
        <input
          id="design-url"
          name="designUrl"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[9px] h-[41px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] leading-[12.71px] text-[#e8e8e8] placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-[21px] flex justify-end gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078] hover:brightness-110 active:brightness-95"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078] hover:brightness-110 active:brightness-95"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const GearIcon = () => (
  <svg
    aria-hidden="true"
    width={14}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

const ChevronUpIcon = ({
  width,
  height,
}: {
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 text-[#d0d0d0]"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    width={15}
    height={15}
    viewBox="0 0 15 15"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.4}
    strokeLinecap="round"
    className="shrink-0 text-[#a4a4a3]"
  >
    <circle cx="7.5" cy="7.5" r="6.4" />
    <path d="M7.5 6.8v3.6" />
    <path d="M7.5 4.6h.01" />
  </svg>
);

/**
 * TestCard
 *
 * A static, self-contained reproduction of the "UI magician Agent" panel from
 * the attached Figma frame. It is a smoke test for the design-to-component
 * path: it takes no props, holds no state and renders literal content only.
 *
 * Colours and sizes are the design's own values, written as Tailwind arbitrary
 * values — the panel is a dark UI whose colours have no equivalent in this
 * app's semantic token layer.
 */

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-black px-5 py-5 font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
    >
      <div className="flex items-start justify-between">
        <h2 className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <span className="text-[#b5b5b5]">
          <GearIcon />
        </span>
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
        <ChevronUp width={8} height={5} />
        <span className="truncate">From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px] text-[13.5px] leading-[16px] text-[#b2b2b1]">
        <ChevronUp width={12} height={8} />
        <span>Add New Design</span>
      </div>

      <div className="mt-[28px]">
        <div className="flex items-center justify-between">
          <label htmlFor="testElem-token">Personal Access Token</label>
          <span className="text-[#a4a4a3]">
            <InfoIcon />
          </span>
        </div>
        <input
          id="testElem-token"
          type="text"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
        />
      </div>

      <div className="mt-[11px]">
        <div className="flex items-center justify-between">
          <label htmlFor="testElem-design-url">Design URL</label>
          <span className="text-[#a3a3a2]">
            <InfoIcon />
          </span>
        </div>
        <input
          id="testElem-design-url"
          type="text"
          readOnly
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] font-primary-bold text-[10.5px] text-[#71726e] placeholder:text-[#71726e] focus:outline-none"
        />
      </div>

      <div className="mt-[23px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const ChevronUp = ({ width, height }: ChevronUpProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M1 7L6 1.6L11 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface ChevronUpProps {
  width: number;
  height: number;
}

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.4V11.3"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="8" cy="5" r="0.9" fill="currentColor" />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const SETTINGS_ICON = "/images/test-card/settings.png";
const CHEVRON_DOWN_ICON = "/images/test-card/chevron-down.png";
const CHEVRON_UP_ICON = "/images/test-card/chevron-up.png";
const INFO_ICON = "/images/test-card/info.png";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * The frame uses its own dark olive/brown palette, which no design token in this
 * repo covers, so the colours are the design's literal values.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-xs text-[#B5B5B5]">
          UI magician Agent
        </span>
        <img src={SETTINGS_ICON} width={14} height={16} alt="Settings" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <img src={CHEVRON_DOWN_ICON} width={8} height={5} alt="" />
        <span className="font-primary-bold text-2xs text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-1.5">
        <img src={CHEVRON_UP_ICON} width={12} height={8} alt="" />
        <span className="font-primary-bold text-xs text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex items-center gap-2">
        <span className="font-primary-bold text-2xs text-[#A4A4A3]">
          Personal Access Token
        </span>
        <img src={INFO_ICON} width={15} height={15} alt="" />
      </div>
      <div className="mt-3 flex h-9 w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
        <span className="font-primary-bold text-2xs text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-[11px] flex items-center gap-2">
        <span className="font-primary-bold text-2xs text-[#A3A3A2]">
          Design URL
        </span>
        <img src={INFO_ICON} width={15} height={15} alt="" />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="font-primary-bold text-2xs text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="ml-1 mt-[22px] flex gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] font-primary-bold text-xs text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

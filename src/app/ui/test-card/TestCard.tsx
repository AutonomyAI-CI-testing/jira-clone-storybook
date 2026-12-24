import { MdExpandLess, MdInfoOutline, MdSettings } from "react-icons/md";

/**
 * Static recreation of the "UI magician Agent" Figma frame (254 x 508).
 *
 * Presentational only: no props, no state and no data source. The field text is
 * placeholder copy and the buttons are visual, so the card can be dropped on
 * screen as-is.
 *
 * The fills and borders are the design's own literals rather than the app's
 * semantic tokens: this frame is a fixed dark plugin panel with no token
 * equivalent, and it deliberately does not follow the app's themes.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary text-[13.5px] leading-[16px] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold">UI magician Agent</span>
        <MdSettings aria-hidden="true" size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <MdExpandLess aria-hidden="true" size={14} />
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-3">
        <MdExpandLess aria-hidden="true" size={16} />
        <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <MdInfoOutline aria-hidden="true" size={15} />
      </div>

      <div className="mt-3 flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] px-5">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]">
          Design URL
        </span>
        <MdInfoOutline aria-hidden="true" size={15} />
      </div>

      <div className="mt-3 flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="font-primary-bold text-[10.5px] leading-[13px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-5 flex gap-4 pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-12 font-primary-bold text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

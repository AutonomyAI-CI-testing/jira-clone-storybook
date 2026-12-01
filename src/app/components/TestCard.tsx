import type { ReactElement } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" Figma frame, used as a
 * smoke test for the design -> component -> preview loop.
 *
 * Self-contained on purpose: no props, no state, no data. The frame's dark
 * palette has no counterpart in this app's semantic tokens, so the colours
 * below are the values taken from the design's style guide.
 */
const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] font-semibold text-[#8c8078]";

export const TestCard = (): ReactElement => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-[62px] font-['Inter',sans-serif]"
  >
    <div className="flex items-start justify-between gap-2">
      <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings
        aria-hidden="true"
        size={16}
        className="mt-px shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-1.5">
      <FiChevronUp
        aria-hidden="true"
        size={10}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="min-w-0 flex-1 truncate text-[11.5px] leading-[13.92px] font-semibold text-[#8b9291]">
        From entire frame to a single screen
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-1.5">
      <FiChevronUp
        aria-hidden="true"
        size={13}
        className="shrink-0 text-[#b2b2b1]"
      />
      <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-1.5">
      <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FiInfo
        aria-hidden="true"
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>
    <div className="mt-3 flex h-[36px] items-center border border-[#a5adad] bg-[#272822] pl-[18px]">
      <span className="truncate text-[11.5px] leading-[13.92px] font-semibold text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[11px] flex items-center gap-1.5">
      <span className="text-[11.5px] leading-[13.92px] font-semibold text-[#a3a3a2]">
        Design URL
      </span>
      <FiInfo
        aria-hidden="true"
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>
    <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] pl-[18px]">
      <span className="truncate text-[10.5px] leading-[12.71px] font-semibold text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[47px] text-[13.5px] leading-[16.34px] font-semibold text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

export default TestCard;

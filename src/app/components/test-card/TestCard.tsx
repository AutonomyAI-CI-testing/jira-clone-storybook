import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" panel from the Test Page
 * Figma frame (254x508). Self-contained: no props, no state, no interactivity.
 *
 * The design's palette sits outside the app's semantic token system, so the
 * colours below are the design's own literal values rather than theme tokens.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1d17] pl-5 pr-[23px] pt-5 font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog size={16} className="text-[#c9c9c9]" aria-hidden />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <FaChevronUp size={8} className="text-[#c9c9c9]" aria-hidden />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <FaChevronUp size={10} className="text-[#c9c9c9]" aria-hidden />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FaInfoCircle size={15} className="text-[#c9c9c9]" aria-hidden />
    </div>

    <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
      <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <FaInfoCircle size={15} className="text-[#c9c9c9]" aria-hidden />
    </div>

    <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] pl-[18px]">
      <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex justify-end gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

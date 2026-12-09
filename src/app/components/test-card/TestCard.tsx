import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * A self-contained smoke test: no props, no state, no handlers. The frame's own
 * palette and metrics are used as arbitrary values because it has no counterpart
 * in the app's semantic tokens.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#0d0d0d] p-[20px] font-primary text-[11.5px] leading-[14px]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden className="text-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FaChevronUp aria-hidden className="text-[8px] text-[#8b9291]" />
      <span className="truncate text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <FaChevronUp aria-hidden className="text-[12px] text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[8px]">
      <span className="font-primary-bold text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FaInfoCircle aria-hidden className="text-[15px] text-[#a4a4a3]" />
    </div>

    <div className="mt-[12px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="truncate text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
    </div>

    <div className="mt-[11px] flex items-center gap-[8px]">
      <span className="font-primary-bold text-[#a3a3a2]">Design URL</span>
      <FaInfoCircle aria-hidden className="text-[15px] text-[#a3a3a2]" />
    </div>

    <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
      <span className="truncate text-[10.5px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-[17px]">
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
        <span className="font-primary-bold text-[#8c8078]">Awesome</span>
      </div>
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
        <span className="font-primary-bold text-[#8c8078]">Prepare</span>
      </div>
    </div>

    <div className="mt-[47px]">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

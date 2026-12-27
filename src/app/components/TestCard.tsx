import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * Standalone panel reproducing the "UI magician Agent" Figma frame.
 *
 * Presentational only: no props, no state and no handlers. The two fields are
 * static boxes showing the design's placeholder text, and the buttons do
 * nothing. Colours and sizes are the frame's literal values, which have no
 * counterpart in this repo's semantic token contract.
 */
export function TestCard() {
  return (
    <div id="testElem" className="h-[508px] w-[254px] bg-black font-primary-bold">
      <div className="flex h-full flex-col px-5 pt-5">
        <div className="flex items-center justify-between">
          <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
            UI magician Agent
          </span>
          <FiSettings aria-hidden className="h-4 w-3.5 shrink-0 text-[#b5b5b5]" />
        </div>

        <div className="mt-[18px] flex items-center gap-[9px]">
          <FiChevronUp
            aria-hidden
            className="h-[5px] w-2 shrink-0 text-[#8b9291]"
          />
          <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[77px] flex items-center gap-[5px]">
          <FiChevronUp aria-hidden className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
          <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
            Add New Design
          </span>
        </div>

        <div className="mt-7 flex items-center gap-2">
          <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
            Personal Access Token
          </span>
          <FiInfo aria-hidden className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
        </div>
        <div className="mt-3 flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
          <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
            {TOKEN_PLACEHOLDER}
          </span>
        </div>

        <div className="mt-[11px] flex items-center gap-2">
          <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
            Design URL
          </span>
          <FiInfo aria-hidden className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]" />
        </div>
        <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
          <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
            {URL_PLACEHOLDER}
          </span>
        </div>

        <div className="mt-[22px] flex gap-[17px] pl-6">
          <button
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-2.5 text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-2.5 text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            Prepare
          </button>
        </div>

        <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
          Recent Breakdowns
        </span>
      </div>
    </div>
  );
}

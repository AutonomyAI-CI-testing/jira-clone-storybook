import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" Figma
 * frame. A smoke test of the design-to-component path: it takes no props, holds
 * no state and is not wired into any route.
 *
 * The frame's palette lives in none of this repo's five themes, so its own
 * values are used as literals here rather than the design-system tokens.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px]/[17px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <span role="img" aria-label="Settings">
        <FaCog size={14} className="text-[#b5b5b5]" />
      </span>
    </div>

    <div className="mt-[17px] flex items-center gap-2 text-[11.5px]/[14px] text-[#8b9291]">
      <FaChevronUp size={10} aria-hidden="true" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[13.5px]/[17px] text-[#b2b2b1]">
      <FaChevronUp size={12} aria-hidden="true" />
      <span>Add New Design</span>
    </div>

    <label
      htmlFor="test-card-token"
      className="mt-[27px] flex items-center gap-2 text-[11.5px]/[14px] text-[#a4a4a3]"
    >
      Personal Access Token
      <span role="img" aria-label="More information about the access token">
        <FaInfoCircle size={13} className="text-[#a4a4a3]" />
      </span>
    </label>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px]/[14px] text-[#737470] placeholder:text-[#737470]"
    />

    <label
      htmlFor="test-card-url"
      className="mt-[11px] flex items-center gap-2 text-[11.5px]/[14px] text-[#a3a3a2]"
    >
      Design URL
      <span role="img" aria-label="More information about the design URL">
        <FaInfoCircle size={13} className="text-[#a3a3a2]" />
      </span>
    </label>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px]/[13px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px]/[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px]/[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] text-[13.5px]/[17px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

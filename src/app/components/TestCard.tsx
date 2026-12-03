import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-[10px] font-primary-bold text-[#8c8078]";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached
 * Figma frame. Self-contained: it takes no props, holds no state and calls
 * nothing. The frame's own palette (a warm grey/orange set on black) has no
 * equivalent in this repo's semantic tokens, so its values are written as
 * arbitrary Tailwind utilities.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-black px-5 pt-5 pb-[62px] font-primary text-[11.5px] leading-[13.92px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <FiSettings aria-hidden size={16} className="shrink-0" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
      <FiChevronUp aria-hidden size={12} className="shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <FiChevronUp aria-hidden size={14} className="shrink-0" />
      <h3 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px] flex items-center gap-2 text-[#a4a4a3]">
      <label htmlFor="test-card-token">Personal Access Token</label>
      <FiInfo aria-hidden size={15} className="shrink-0" />
    </div>

    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2 text-[#a3a3a2]">
      <label htmlFor="test-card-url">Design URL</label>
      <FiInfo aria-hidden size={15} className="shrink-0" />
    </div>

    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

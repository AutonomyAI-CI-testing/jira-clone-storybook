import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Approximates the supplied Figma frame: a dark settings panel with a titled
 * header, a collapsed summary row, an "Add New Design" form and a footer
 * heading. Deliberately self-contained — no props, no state, no behaviour — so
 * it can be rendered on its own as a smoke test.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pt-5 pb-8 font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden className="shrink-0 text-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FaChevronUp
        aria-hidden
        className="shrink-0 text-[8px] text-[#8b9291]"
      />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[7px]">
      <FaChevronUp
        aria-hidden
        className="shrink-0 text-[12px] text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <span className="text-[#a4a4a3]">Personal Access Token</span>
      <FaInfoCircle aria-hidden className="text-[15px] text-[#a4a4a3]" />
    </div>
    <div className="mt-3 flex h-[36px] items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[#737470]">
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[#a3a3a2]">Design URL</span>
      <FaInfoCircle aria-hidden className="text-[15px] text-[#a3a3a2]" />
    </div>
    <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-[19px] text-[#71726e]">
      https://www.figma.com/file/:
    </div>

    <div className="mt-[22px] ml-6 flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

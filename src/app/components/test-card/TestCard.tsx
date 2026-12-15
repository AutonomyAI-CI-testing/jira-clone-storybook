import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component: a static render of the "UI magician Agent" panel from
 * the Figma frame. Self-contained, takes no props and nothing on it is wired
 * up — the fields are placeholders and the buttons have no handler.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 text-left font-primary"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </h2>
      <FiSettings aria-hidden size={16} className="text-[#B5B5B5]" />
    </div>

    <p className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[11.5px] leading-[13.92px] text-[#8B9291]">
      <FiChevronUp aria-hidden size={12} className="shrink-0" />
      From entire frame to a singl...
    </p>

    <h3 className="mt-[77px] flex items-center gap-[5px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
      <FiChevronUp aria-hidden size={14} className="shrink-0" />
      Add New Design
    </h3>

    <label
      htmlFor="test-card-token"
      className="mt-[28px] flex items-center gap-[12px] text-[11.5px] leading-[13.92px] text-[#A4A4A3]"
    >
      Personal Access Token
      <FiInfo aria-hidden size={15} className="shrink-0" />
    </label>
    <input
      id="test-card-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <label
      htmlFor="test-card-design-url"
      className="mt-[11px] flex items-center gap-[12px] text-[11.5px] leading-[13.92px] text-[#A3A3A2]"
    >
      Design URL
      <FiInfo aria-hidden size={15} className="shrink-0" />
    </label>
    <input
      id="test-card-design-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-9 w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726E] placeholder:text-[#71726E]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] border-none bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded-[4px] border-none bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);

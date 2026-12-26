import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "Add New Design" Figma frame.
 *
 * Self-contained smoke-test component: no props, no state, no handlers, and it
 * is not wired into any route. The frame's palette and type sizes sit outside
 * this repo's design tokens, so they are carried across as literals.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-[family-name:Inter,ui-sans-serif,system-ui,sans-serif]"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden className="shrink-0 text-[#B5B5B5]" size={16} />
    </div>

    {/* Collapsed frame summary */}
    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <FiChevronUp aria-hidden className="shrink-0 text-[#8B9291]" size={10} />
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <FiChevronUp aria-hidden className="shrink-0 text-[#B2B2B1]" size={12} />
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] font-semibold leading-[13.92px] text-[#A4A4A3]"
      >
        Personal Access Token
      </label>
      <FiInfo aria-hidden className="shrink-0 text-[#B5B5B5]" size={15} />
    </div>
    <input
      id="test-card-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-5 text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
    />

    {/* Design URL */}
    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className="text-[11.5px] font-semibold leading-[13.92px] text-[#A3A3A2]"
      >
        Design URL
      </label>
      <FiInfo aria-hidden className="shrink-0 text-[#B5B5B5]" size={15} />
    </div>
    <input
      id="test-card-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] font-semibold leading-[12.71px] text-[#71726E] placeholder:text-[#71726E] focus:outline-none"
    />

    {/* Actions */}
    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold leading-[13.92px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold leading-[13.92px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h2>
  </div>
);

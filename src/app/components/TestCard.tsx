import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke-test card: a static reproduction of the "UI magician Agent" Figma frame.
 * Self-contained on purpose — no props, no state, no data, no handlers.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1c1c1c] p-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex cursor-pointer items-center justify-center"
      >
        <FaCog size={16} aria-hidden="true" />
      </button>
    </div>

    {/* Collapsed section */}
    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FaChevronUp size={8} aria-hidden="true" className="shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <FaChevronUp size={12} aria-hidden="true" className="shrink-0" />
      <span>Add New Design</span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px]">
      <div className="flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        <label htmlFor="test-card-access-token">Personal Access Token</label>
        <FaInfoCircle
          size={15}
          role="img"
          aria-label="About the personal access token"
          className="shrink-0"
        />
      </div>
      <input
        id="test-card-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-[37px] w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-[11px]">
      <div className="flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        <label htmlFor="test-card-design-url">Design URL</label>
        <FaInfoCircle
          size={15}
          role="img"
          aria-label="About the design URL"
          className="shrink-0"
        />
      </div>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] leading-[12.71px] text-[#71726e] outline-none placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-[20px] flex gap-[17px] pl-[24px]">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <div className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Smoke-test render of the attached Figma frame ("UI magician Agent" panel).
// Self-contained on purpose: no props, no state, no data.
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 pt-5 pb-16 font-primary"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Settings"
          className="flex-center text-[#b5b5b5]"
        >
          <FiSettings aria-hidden size={16} />
        </button>
      </div>

      {/* Collapsed summary */}
      <div className="mt-[34px] flex items-center gap-2">
        <FiChevronUp aria-hidden size={12} className="shrink-0 text-[#8b9291]" />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[75px] flex items-center gap-2">
        <FiChevronUp aria-hidden size={14} className="shrink-0 text-[#b2b2b1]" />
        <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px]">
        <div className="flex items-center gap-3">
          <label
            htmlFor="test-card-token"
            className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <FiInfo aria-hidden size={15} className="shrink-0 text-[#a4a4a3]" />
        </div>
        <input
          id="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#a4a4a3] placeholder:text-[#737470]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[11px]">
        <div className="flex items-center gap-3">
          <label
            htmlFor="test-card-design-url"
            className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <FiInfo aria-hidden size={15} className="shrink-0 text-[#a3a3a2]" />
        </div>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#a3a3a2] placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="mt-[23px] flex justify-end gap-[17px]">
        <button
          type="button"
          className="flex-center h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex-center h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <h3 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

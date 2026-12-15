import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A static reproduction of the "UI magician Agent" Figma frame.
 *
 * Colours are the frame's own values as arbitrary Tailwind values: the design's
 * olive/brown palette has no equivalent in this repo's semantic tokens, and this
 * is a one-off smoke-test card rather than part of the design system.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary-bold"
  >
    {/* Title row */}
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Open settings"
        className="text-[#b5b5b5]"
      >
        <FiSettings aria-hidden size={16} />
      </button>
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-[9px]">
      <FiChevronUp aria-hidden size={12} className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    {/* Section header */}
    <div className="mt-[82px] flex items-center gap-[5px]">
      <FiChevronUp aria-hidden size={14} className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px]">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden size={15} className="text-[#a4a4a3]" />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] leading-[13.92px] text-[#b5b5b5] outline-none placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-[11px]">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden size={15} className="text-[#a3a3a2]" />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] leading-[12.71px] text-[#b5b5b5] outline-none placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-5 flex justify-center gap-[17px]">
      {["Awesome", "Prepare"].map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    {/* Recent Breakdowns */}
    <h3 className="mt-[49px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

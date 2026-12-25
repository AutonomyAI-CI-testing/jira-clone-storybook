import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const BUTTON_LABELS = ["Awesome", "Prepare"];

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * This is a smoke-test fixture for the design-to-code path: it is not routed,
 * not imported by anything, and deliberately uses literal values from the
 * design rather than the repo's semantic tokens (the frame is a dark panel
 * from an unrelated product, so the token set would not describe it).
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 pb-16 pt-5 font-[Inter,sans-serif]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold text-[#B5B5B5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden size={15} className="text-[#B5B5B5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp aria-hidden size={9} className="shrink-0 text-[#8B9291]" />
        <span className="truncate text-[11.5px] font-semibold text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="h-[76px]" />

      <div className="flex items-center gap-2">
        <FaChevronUp
          aria-hidden
          size={11}
          className="shrink-0 text-[#B2B2B1]"
        />
        <span className="text-[13.5px] font-semibold text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <label
        htmlFor="test-card-token"
        className="mt-[28px] flex items-center gap-2 text-[11.5px] font-semibold text-[#A4A4A3]"
      >
        Personal Access Token
        <FaInfoCircle aria-hidden size={13} className="shrink-0" />
      </label>
      <input
        id="test-card-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[11px] block h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[18px] text-[11.5px] font-semibold text-[#737470] placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-url"
        className="mt-[12px] flex items-center gap-2 text-[11.5px] font-semibold text-[#A3A3A2]"
      >
        Design URL
        <FaInfoCircle aria-hidden size={13} className="shrink-0" />
      </label>
      <input
        id="test-card-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] block h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] font-semibold text-[#71726E] placeholder:text-[10.5px] placeholder:text-[#71726E]"
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-[47px] text-[13.5px] font-semibold text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

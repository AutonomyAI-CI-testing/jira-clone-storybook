import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from a Figma frame.
 * Smoke test: self-contained, no props, no state.
 *
 * Colours are the frame's own values rather than semantic tokens — nothing in
 * the app's palette is close enough, and this panel is a standalone dark
 * surface that no screen imports.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4">
          UI magician Agent
        </span>
        <FiSettings aria-hidden size={15} />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp aria-hidden size={10} className="text-[#8b9291]" />
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl…
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FiChevronUp aria-hidden size={13} className="text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <label
        htmlFor="test-card-token"
        className="mt-7 flex items-center gap-1 text-[#a4a4a3]"
      >
        <span className="font-primary-bold text-[11.5px] leading-[14px]">
          Personal Access Token
        </span>
        <FiInfo aria-hidden size={15} />
      </label>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-3 font-primary-bold text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      <label
        htmlFor="test-card-design-url"
        className="mt-3 flex items-center gap-1 text-[#a3a3a2]"
      >
        <span className="font-primary-bold text-[11.5px] leading-[14px]">
          Design URL
        </span>
        <FiInfo aria-hidden size={15} />
      </label>
      <input
        id="test-card-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-3 font-primary-bold text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-5 ml-6 flex gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

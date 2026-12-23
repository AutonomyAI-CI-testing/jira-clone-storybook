import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the Test Page Figma
 * frame. It is a smoke test of the design-to-code path: no props, no state and
 * no behaviour, so the fields are read-only placeholders and the buttons are
 * inert. The frame's colours are used literally because the palette has no
 * matching token and adding one would mean editing the theme file.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] p-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#b5b5b5]">UI magician Agent</span>
        <FiSettings aria-hidden size={16} className="shrink-0 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp
          aria-hidden
          size={10}
          className="shrink-0 text-[#8b9291]"
        />
        <span className="truncate text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-3">
        <FiChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="text-xs text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-7">
        <div className="flex items-center gap-2">
          <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
            Personal Access Token
          </label>
          <FiInfo aria-hidden size={15} className="shrink-0 text-[#a4a4a3]" />
        </div>
        <input
          id="test-card-token"
          type="text"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-4 text-2xs text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center gap-2">
          <label htmlFor="test-card-url" className="text-2xs text-[#a3a3a2]">
            Design URL
          </label>
          <FiInfo aria-hidden size={15} className="shrink-0 text-[#a3a3a2]" />
        </div>
        <input
          id="test-card-url"
          type="text"
          readOnly
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-4 text-2xs text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-[22px] flex items-center justify-center gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-12 text-xs text-[#b0b0b0]">Recent Breakdowns</h2>
    </div>
  );
};

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma test
 * frame. Deliberately self-contained: no props, no state and no handlers.
 * Spacing, colour and type values are approximate, read off the frame's
 * exported style guide.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary text-[13.5px] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold">UI magician Agent</span>
        <FiSettings aria-hidden className="shrink-0 text-[#b5b5b5]" size={16} />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <FiChevronUp aria-hidden className="shrink-0 text-[#8b9291]" size={8} />
        <span className="truncate text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-2">
        <FiChevronUp aria-hidden className="shrink-0 text-[#b2b2b1]" size={12} />
        <span className="text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-7 flex items-center justify-between">
        <label className="text-[11.5px] text-[#a4a4a3]" htmlFor="test-card-token">
          Personal Access Token
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
      </div>
      <input
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-2 text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
        id="test-card-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <div className="mt-3 flex items-center justify-between">
        <label className="text-[11.5px] text-[#a3a3a2]" htmlFor="test-card-url">
          Design URL
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a3a3a2]" size={15} />
      </div>
      <input
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-2 text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        id="test-card-url"
        placeholder="https://www.figma.com/file/:"
      />

      <div className="mt-[22px] flex justify-end gap-[17px]">
        <button
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
          type="button"
        >
          Awesome
        </button>
        <button
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
          type="button"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</div>
    </div>
  );
};

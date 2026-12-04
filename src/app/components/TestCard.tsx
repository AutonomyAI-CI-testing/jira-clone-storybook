import { FiChevronDown, FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// The frame's palette has no counterpart in the app's semantic tokens, so this
// self-contained smoke-test card uses the design's own values directly.
const ACTION_BUTTON =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] hover:bg-[#9c4420] active:bg-[#6d2f12]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1e1e1e] p-5 font-primary-bold text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] leading-[16.34px]">UI magician Agent</h2>
        <FiSettings aria-hidden size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-2 pl-[3px] text-[#8b9291]">
        <FiChevronUp aria-hidden className="shrink-0" size={10} />
        <p className="min-w-0 truncate text-[11.5px] leading-[13.92px]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-1 text-[#b2b2b1]">
        <FiChevronDown aria-hidden className="shrink-0" size={13} />
        <h3 className="text-[13.5px] leading-[16.34px]">Add New Design</h3>
      </div>

      <label
        htmlFor="testElem-token"
        className="mt-[28px] flex items-center gap-2"
      >
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
      </label>
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] placeholder:text-[#737470]"
      />

      <label htmlFor="testElem-url" className="mt-3 flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo aria-hidden className="shrink-0 text-[#a3a3a2]" size={15} />
      </label>
      <input
        id="testElem-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex items-center justify-center gap-4">
        <button type="button" className={ACTION_BUTTON}>
          Awesome
        </button>
        <button type="button" className={ACTION_BUTTON}>
          Prepare
        </button>
      </div>

      <h3 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

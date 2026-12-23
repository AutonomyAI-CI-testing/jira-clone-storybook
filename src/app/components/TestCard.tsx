import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component built from the "UI magician Agent" Figma frame.
 * Self-contained: no props, no state, no data. Colours and spacing are
 * approximations of the reference, which is a dark panel that this repo's
 * semantic (light Atlassian) tokens cannot express.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#101010] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="flex items-center justify-center text-[#b5b5b5] hover:text-white"
      >
        <FiSettings size={14} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp size={10} className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp size={12} className="shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <button
        type="button"
        aria-label="About the personal access token"
        className="flex items-center justify-center text-[#a4a4a3] hover:text-white"
      >
        <FiInfo size={15} />
      </button>
    </div>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <button
        type="button"
        aria-label="About the design URL"
        className="flex items-center justify-center text-[#a3a3a2] hover:text-white"
      >
        <FiInfo size={15} />
      </button>
    </div>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
    />

    <div className="ml-6 mt-[22px] flex items-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078] hover:bg-[#9c4520]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078] hover:bg-[#9c4520]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

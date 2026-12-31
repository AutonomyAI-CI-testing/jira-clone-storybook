import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * A self-contained reproduction of the "UI magician Agent" panel from the
 * Figma frame. Smoke-test scope: no props, no state, no interactivity, and the
 * design's own palette rather than the repo's semantic tokens.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px] leading-[16px] text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="shrink-0 text-[#b5b5b5]"
      >
        <FaCog aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>

    <div className="mt-[18px] flex min-w-0 items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        className="h-2 w-2 shrink-0 text-[#b5b5b5]"
      />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        className="h-3 w-3 shrink-0 text-[#b5b5b5]"
      />
      <span>Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <label
        htmlFor="testElem-token"
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <FaInfoCircle
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      id="testElem-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="testElem-design-url"
        className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <FaInfoCircle
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-[#a3a3a2]"
      />
    </div>
    <input
      id="testElem-design-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex items-center justify-center gap-[17px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</div>
  </div>
);

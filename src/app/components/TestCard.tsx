import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component built from a Figma frame. Self-contained: no props, no
 * state, static markup only. Colours and sizes are the design's own values, not
 * the app's semantic tokens, because this palette is outside the theme system.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#1C1D17] p-5 font-primary">
    {/* Title */}
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="shrink-0 text-[#b5b5b5]" />
    </div>

    {/* Collapsed section */}
    <div className="mt-4 flex items-center gap-2">
      <FiChevronUp aria-hidden size={14} className="shrink-0 text-[#b5b5b5]" />
      <span className="truncate text-[11.5px] leading-4 text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[60px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={14} className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-4 text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden size={15} className="shrink-0 text-[#a4a4a3]" />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 box-border h-9 w-full rounded-none border-none bg-[#272822] px-4 text-[11.5px] text-[#737470] outline-1 outline-[#a5adad] placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-4 text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden size={15} className="shrink-0 text-[#a3a3a2]" />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 box-border h-[37px] w-full rounded-none border-none bg-[#272822] px-4 text-[10.5px] text-[#71726e] outline-2 outline-[#929291] placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-6 flex gap-[15px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-4 text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-4 text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Footer */}
    <p className="mt-12 text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

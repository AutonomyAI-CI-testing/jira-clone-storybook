import {
  FaChevronDown,
  FaChevronUp,
  FaCircleInfo,
  FaGear,
} from "react-icons/fa6";

/**
 * Standalone reproduction of a single Figma frame: a dark "UI magician Agent"
 * settings panel. Self-contained by design — it takes no props and holds no
 * state, so every value it renders is written here.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs text-[#b5b5b5]">UI magician Agent</span>
      <FaGear aria-hidden className="shrink-0 text-[#b5b5b5]" size={15} />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp aria-hidden className="shrink-0 text-[#b5b5b5]" size={9} />
      <span className="truncate text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-2">
      <FaChevronDown aria-hidden className="shrink-0 text-[#b2b2b1]" size={12} />
      <span className="text-xs text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
        Personal Access Token
      </label>
      <FaCircleInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
    </div>
    <input
      id="test-card-token"
      name="test-card-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-2xs text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label htmlFor="test-card-design-url" className="text-2xs text-[#a3a3a2]">
        Design URL
      </label>
      <FaCircleInfo aria-hidden className="shrink-0 text-[#a3a3a2]" size={15} />
    </div>
    <input
      id="test-card-design-url"
      name="test-card-design-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-2xs text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex justify-end gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[47px] text-xs text-[#b0b0b0]">Recent Breakdowns</h2>
  </div>
);

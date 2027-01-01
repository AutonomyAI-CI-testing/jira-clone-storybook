import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * A static, self-contained card used as a smoke test of the design-to-preview
 * path. It reproduces the attached Figma frame (a dark "UI magician Agent"
 * panel) with Tailwind classes only: no props, no state and no data.
 *
 * The frame is set in Inter with its own dark/orange palette, neither of which
 * this app uses; the closest local equivalents stand in (font-primary for the
 * family, text-xs/text-2xs for 13.5px/11.5px), so the spacing, colors and type
 * are approximations rather than a pixel match.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#0d0d0d] px-5 pb-10 pt-5 font-primary text-xs text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-xs text-[#b5b5b5]">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="flex items-center text-[#b5b5b5]"
      >
        <FaCog aria-hidden="true" size={14} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        size={10}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="truncate text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FaChevronUp
        aria-hidden="true"
        size={12}
        className="shrink-0 text-[#b2b2b1]"
      />
      <span className="text-xs text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-7 flex items-center justify-between">
      <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
        Personal Access Token
      </label>
      <FaInfoCircle aria-hidden="true" size={15} className="text-[#a4a4a3]" />
    </div>

    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2.5 h-9 w-full border border-[#a5adad] bg-[#272822] px-5 text-2xs text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[13px] flex items-center justify-between">
      <label htmlFor="test-card-url" className="text-2xs text-[#a3a3a2]">
        Design URL
      </label>
      <FaInfoCircle aria-hidden="true" size={15} className="text-[#a3a3a2]" />
    </div>

    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-2.5 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-2xs text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex items-center justify-between">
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

    <h3 className="mt-[46px] text-xs text-[#b0b0b0]">Recent Breakdowns</h3>
  </div>
);

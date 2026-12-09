import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card reproducing the referenced Figma frame.
 *
 * Deliberately self-contained: no props, no state, no data and no behaviour —
 * the fields and buttons are inert markup. It also uses the frame's literal
 * colours as arbitrary values rather than the app's semantic tokens, because
 * the frame's black/brown palette has no equivalent in the design system.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black p-5 pb-[62px] font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={10} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="text-[#b2b2b1]" />
      <h3 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label htmlFor="test-card-token" className="text-[#a4a4a3]">
        Personal Access Token
      </label>
      <FiInfo aria-hidden size={15} className="text-[#a4a4a3]" />
    </div>
    <input
      id="test-card-token"
      name="test-card-token"
      type="text"
      autoComplete="off"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-[18px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label htmlFor="test-card-design-url" className="text-[#a3a3a2]">
        Design URL
      </label>
      <FiInfo aria-hidden size={15} className="text-[#a3a3a2]" />
    </div>
    <input
      id="test-card-design-url"
      name="test-card-design-url"
      type="text"
      autoComplete="off"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] ml-6 flex gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

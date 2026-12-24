import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Reproduces the "UI magician Agent" panel from the attached Figma frame.
 *
 * A self-contained smoke test: no props, no state and no behaviour. Nothing in
 * the app renders it — it is only reachable through its story.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[11.5px] leading-[13.9px] text-[#a4a4a3]"
  >
    <div className="flex items-center justify-between text-[13.5px] leading-[16.3px] text-[#b5b5b5]">
      <span>UI magician Agent</span>
      <FiSettings aria-hidden="true" className="shrink-0" size={15} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={12} />
      <span>From entire frame to a singl...</span>
    </div>

    {/* Space the collapsed panel body occupies in the frame. */}
    <div aria-hidden="true" className="h-[78px]" />

    <div className="flex items-center gap-[9px] text-[13.5px] leading-[16.3px] text-[#b2b2b1]">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={14} />
      <span>Add New Design</span>
    </div>

    <label
      htmlFor="test-card-personal-access-token"
      className="mt-[30px] flex items-center justify-between"
    >
      <span>Personal Access Token</span>
      <FiInfo aria-hidden="true" className="shrink-0" size={15} />
    </label>
    <input
      id="test-card-personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[10px] h-[39px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[#737470] placeholder:text-[#737470]"
    />

    <label
      htmlFor="test-card-design-url"
      className="mt-[10px] flex items-center justify-between"
    >
      <span>Design URL</span>
      <FiInfo aria-hidden="true" className="shrink-0" size={15} />
    </label>
    <input
      id="test-card-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[9px] h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.7px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[20px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[13.5px] leading-[16.3px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

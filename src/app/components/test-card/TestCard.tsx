import {
  HiChevronDown,
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Static reproduction of the "UI magician Agent" panel from the reference
 * Figma frame. Self-contained: no props, no data, no interaction.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-xs">UI magician Agent</h2>
      <HiOutlineCog aria-hidden size={16} className="shrink-0" />
    </div>

    <div className="mt-[18px] flex items-center gap-3">
      <HiChevronDown
        aria-hidden
        size={12}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="min-w-0 truncate text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-3">
      <HiChevronUp aria-hidden size={12} className="shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-7 flex items-center gap-5">
      <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
        Personal Access Token
      </label>
      <HiOutlineInformationCircle
        aria-hidden
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      id="test-card-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-2xs text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-5">
      <label htmlFor="test-card-design-url" className="text-2xs text-[#a3a3a2]">
        Design URL
      </label>
      <HiOutlineInformationCircle
        aria-hidden
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>
    <input
      id="test-card-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-2xs text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="ml-6 mt-[22px] flex items-center gap-[17px]">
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

    <h2 className="mt-[46px] font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

export default TestCard;

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A static reproduction of the "UI magician Agent" panel from the Test Page Figma frame.
 *
 * Self-contained: no props, no state, no data. The frame is a standalone dark panel whose
 * palette sits outside the app's semantic tokens (it cannot be expressed in the six themes),
 * so its colours are used directly here rather than mapped onto the theme layer.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary text-2xs text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-sm">UI magician Agent</span>
      <FiSettings aria-hidden="true" size={16} className="shrink-0" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden="true" size={12} className="shrink-0" />
      <span className="truncate text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <FiChevronUp aria-hidden="true" size={12} className="shrink-0" />
      <span className="font-primary-bold text-sm text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[30px] flex items-center gap-[18px]">
      <label htmlFor="test-card-token" className="text-[#a4a4a3]">
        Personal Access Token
      </label>
      <FiInfo aria-hidden="true" size={15} className="shrink-0" />
    </div>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] px-[19px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-[18px]">
      <label htmlFor="test-card-url" className="text-[#a3a3a2]">
        Design URL
      </label>
      <FiInfo aria-hidden="true" size={15} className="shrink-0" />
    </div>
    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[19px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="ml-6 mt-[23px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] font-primary-bold text-sm text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

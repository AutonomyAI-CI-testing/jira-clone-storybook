import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Self-contained smoke-test component built from the "UI magician Agent" Figma
 * frame. It takes no props and holds its own placeholder content.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-4 font-primary-bold text-[#B5B5B5]"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-[13.5px] leading-[16.34px]">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Open settings"
        className="flex cursor-pointer items-center rounded text-[#B0B0B0]"
      >
        <FiSettings aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
      <FiChevronUp aria-hidden="true" size={12} />
      <span className="text-[11.5px] leading-[13.92px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#B2B2B1]">
      <FiChevronUp aria-hidden="true" size={16} />
      <h3 className="text-[13.5px] leading-[16.34px]">Add New Design</h3>
    </div>

    <div className="mt-[28px] flex items-center gap-1.5 text-[#A4A4A3]">
      <label
        htmlFor="test-card-token"
        className="text-[11.5px] leading-[13.92px]"
      >
        Personal Access Token
      </label>
      <FiInfo aria-hidden="true" size={15} />
    </div>
    <input
      id="test-card-token"
      readOnly
      value="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] pl-[18px] text-[11.5px] leading-[13.92px] text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-1.5 text-[#A3A3A2]">
      <label htmlFor="test-card-url" className="text-[11.5px] leading-[13.92px]">
        Design URL
      </label>
      <FiInfo aria-hidden="true" size={15} />
    </div>
    <input
      id="test-card-url"
      readOnly
      value="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-[18px] text-[10.5px] leading-[12.71px] text-[#71726E]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);

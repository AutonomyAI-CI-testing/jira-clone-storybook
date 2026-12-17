import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * Self-contained approximation of the "UI magician Agent" frame from Figma.
 * Takes no props and renders fixed placeholder content — a smoke test, not a
 * production component.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#1C1D17] font-primary">
    <div className="h-[9px] w-full bg-[#161613]" />

    <div className="px-5 pb-[62px] pt-[11px]">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <FiSettings aria-hidden="true" size={16} className="text-[#B5B5B5]" />
      </div>

      <div className="mt-[17px] flex items-center gap-[9px]">
        <FiChevronUp aria-hidden="true" size={10} className="text-[#8B9291]" />
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <FiChevronUp aria-hidden="true" size={12} className="text-[#B2B2B1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[27px] flex items-center gap-[18px]">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden="true" size={15} className="text-[#A4A4A3]" />
      </div>

      <input
        id="test-card-token"
        type="text"
        readOnly
        placeholder={TOKEN_PLACEHOLDER}
        className="mt-[12px] h-[36px] w-[211px] rounded-none border border-solid border-[#A5ADAD] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
      />

      <div className="mt-[11px] flex items-center gap-[18px]">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden="true" size={15} className="text-[#A3A3A2]" />
      </div>

      <input
        id="test-card-url"
        type="text"
        readOnly
        placeholder={URL_PLACEHOLDER}
        className="mt-[11px] h-[37px] w-[211px] rounded-none border-2 border-solid border-[#929291] bg-[#272822] px-[20px] font-primary-bold text-[10.5px] text-[#71726E] placeholder:text-[#71726E] focus:outline-none"
      />

      <div className="ml-[24px] mt-[22px] flex gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded border-none bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded border-none bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  </div>
);

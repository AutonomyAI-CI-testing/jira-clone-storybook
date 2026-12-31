import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pb-8 pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden className="shrink-0 text-[#B5B5B5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden className="shrink-0 text-[#8B9291]" size={12} />
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden className="shrink-0 text-[#B2B2B1]" size={14} />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <FiInfo aria-hidden className="shrink-0 text-[#A4A4A3]" size={15} />
    </div>

    <div className="mt-[10px] flex h-[36px] w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[21px]">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[13px] flex items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
        Design URL
      </span>
      <FiInfo aria-hidden className="shrink-0 text-[#A3A3A2]" size={15} />
    </div>

    <div className="mt-[9px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[22px]">
      <span className="font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726E]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-6 flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

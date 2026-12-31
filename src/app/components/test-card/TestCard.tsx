import { HiChevronUp, HiCog } from "react-icons/hi";
import { IoInformationCircleOutline } from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#B5B5B5]">
          UI magician Agent
        </span>
        <HiCog aria-hidden size={16} className="shrink-0 text-[#B5B5B5]" />
      </div>

      <div className="mt-[22px] flex items-center gap-2">
        <HiChevronUp aria-hidden size={12} className="shrink-0 text-[#8B9291]" />
        <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[72px] flex items-center gap-2">
        <HiChevronUp aria-hidden size={14} className="shrink-0 text-[#B2B2B1]" />
        <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[26px] flex items-center justify-between">
        <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#A4A4A3]">
          Personal Access Token
        </span>
        <IoInformationCircleOutline
          aria-hidden
          size={15}
          className="shrink-0 text-[#A4A4A3]"
        />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full rounded-none border border-[#A5ADAD] bg-[#272822] px-[11px] text-[11.5px] leading-[13.92px] font-primary-bold text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center justify-between">
        <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#A3A3A2]">
          Design URL
        </span>
        <IoInformationCircleOutline
          aria-hidden
          size={15}
          className="shrink-0 text-[#A3A3A2]"
        />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[11px] text-[10.5px] leading-[12.71px] font-primary-bold text-[#71726E] placeholder:text-[#71726E]"
      />

      <div className="mt-[23px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] font-primary-bold text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] font-primary-bold text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] text-[13.5px] leading-[16.34px] font-primary-bold text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

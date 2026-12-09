import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1b1b1b] px-5 pb-[62px] pt-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <FiSettings aria-hidden className="h-4 w-4 shrink-0" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp aria-hidden className="h-2 w-2 shrink-0 text-[#8b9291]" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FiChevronUp aria-hidden className="h-3 w-3 shrink-0 text-[#b2b2b1]" />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <label className="mt-[28px] block">
        <span className="flex items-center gap-5 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
          <FiInfo aria-hidden className="h-[15px] w-[15px] shrink-0" />
        </span>
        <input
          className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          type="text"
        />
      </label>

      <label className="mt-[11px] block">
        <span className="flex items-center gap-5 text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
          <FiInfo aria-hidden className="h-[15px] w-[15px] shrink-0" />
        </span>
        <input
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
          placeholder="https://www.figma.com/file/:"
          type="text"
        />
      </label>

      <div className="mt-[22px] flex items-center gap-[17px]">
        <button
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
          type="button"
        >
          Awesome
        </button>
        <button
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
          type="button"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

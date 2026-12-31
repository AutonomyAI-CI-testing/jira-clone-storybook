import { FaCog, FaChevronUp, FaInfoCircle } from "react-icons/fa";

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-5 font-primary"
    >
      <div className="-mx-5 h-[9px] shrink-0 bg-black" />

      <div className="mt-[11px] flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <FaCog size={16} className="shrink-0 text-[#B5B5B5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FaChevronUp size={10} className="shrink-0 text-[#8B9291]" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <FaChevronUp size={12} className="shrink-0 text-[#B2B2B1]" />
        <span className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
          Personal Access Token
        </span>
        <FaInfoCircle size={15} className="shrink-0 text-[#A4A4A3]" />
      </div>

      <div className="mt-3 flex h-[36px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-[11px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
          Design URL
        </span>
        <FaInfoCircle size={15} className="shrink-0 text-[#A3A3A2]" />
      </div>

      <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
        <span className="text-[10.5px] leading-[12.71px] text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-[23px] flex gap-4 pl-[24px]">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

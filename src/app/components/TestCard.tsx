import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const BUTTON_CLASSES =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] font-primary-bold text-[#8c8078]";

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1e1e1e] font-primary"
    >
      <div className="h-[9px] w-full shrink-0 bg-[#2a2a2a]" />

      <div className="flex flex-col px-[20px]">
        <div className="mt-[11px] flex items-center justify-between">
          <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#b5b5b5]">
            UI magician Agent
          </span>
          <FiSettings
            size={14}
            aria-hidden="true"
            className="mr-[4px] shrink-0 text-[#b5b5b5]"
          />
        </div>

        <div className="mt-[18px] flex items-center gap-[9px]">
          <FiChevronUp
            size={8}
            aria-hidden="true"
            className="ml-[3px] shrink-0 text-[#8b9291]"
          />
          <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#8b9291]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[77px] flex items-center gap-[5px]">
          <FiChevronUp
            size={12}
            aria-hidden="true"
            className="ml-[6px] shrink-0 text-[#b2b2b1]"
          />
          <span className="text-[13.5px] leading-[16.34px] font-primary-bold text-[#b2b2b1]">
            Add New Design
          </span>
        </div>

        <div className="mt-[28px] flex items-center justify-between pr-[46px]">
          <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#a4a4a3]">
            Personal Access Token
          </span>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>

        <div className="mt-[11px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[18px]">
          <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#737470]">
            figd_xxxxxxxxxxxxxxxxxx
          </span>
        </div>

        <div className="mt-[11px] flex items-center justify-between pr-[119px]">
          <span className="text-[11.5px] leading-[13.92px] font-primary-bold text-[#a3a3a2]">
            Design URL
          </span>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>

        <div className="mt-[10px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[18px]">
          <span className="text-[10.5px] leading-[12.71px] font-primary-bold text-[#71726e]">
            https://www.figma.com/file/:
          </span>
        </div>

        <div className="mt-[23px] ml-[24px] flex gap-[17px]">
          <button type="button" className={BUTTON_CLASSES}>
            Awesome
          </button>
          <button type="button" className={BUTTON_CLASSES}>
            Prepare
          </button>
        </div>

        <div className="mt-[46px] text-[13.5px] leading-[16.34px] font-primary-bold text-[#b0b0b0]">
          Recent Breakdowns
        </div>
      </div>
    </div>
  );
};

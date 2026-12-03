import {
  IoChevronDown,
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1e1e1e] pb-[62px] pt-5"
    >
      <div className="flex items-center justify-between px-5">
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline
          aria-hidden="true"
          className="shrink-0 text-[#b5b5b5]"
          size={16}
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2 px-5">
        <IoChevronDown
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
          size={12}
        />
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[52px] h-px w-full bg-[#333333]" />

      <div className="mt-[25px] flex items-center gap-[9px] px-5">
        <IoChevronUp
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
          size={14}
        />
        <span className="font-primary text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-[23px] px-5">
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a4a4a3]"
          size={15}
        />
      </div>

      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="ml-[18px] mt-[10px] h-[39px] w-[214px] border border-[#a5adad] bg-[#272822] px-5 font-primary-light text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#737470]"
      />

      <div className="mt-[10px] flex items-center gap-[15px] px-5">
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a3a3a2]"
          size={15}
        />
      </div>

      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="ml-[18px] mt-[9px] h-[41px] w-[214px] border-2 border-[#929291] bg-[#272822] px-5 font-primary-light text-[10.5px] leading-[12.71px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />

      <div className="ml-[43px] mt-[18px] flex gap-[15px]">
        <button
          type="button"
          className="h-[40px] w-[87px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[40px] w-[87px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[5px] h-px w-full bg-[#333333]" />

      <span className="mt-[40px] px-5 font-primary text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

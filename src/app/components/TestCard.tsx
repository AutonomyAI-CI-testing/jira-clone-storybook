import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-black px-5 pt-5 pb-4"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Agent settings"
          className="text-[#b5b5b5]"
        >
          <HiOutlineCog size={16} />
        </button>
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <HiOutlineChevronUp
          aria-hidden="true"
          size={10}
          className="shrink-0 text-[#8b9291]"
        />
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-[9px]">
        <HiOutlineChevronUp
          aria-hidden="true"
          size={12}
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-4">
        <label
          htmlFor="testElem-token"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <button
          type="button"
          aria-label="About the personal access token"
          className="text-[#a4a4a3]"
        >
          <HiOutlineInformationCircle size={15} />
        </button>
      </div>
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-[18px] font-primary text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-4">
        <label
          htmlFor="testElem-design-url"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <button
          type="button"
          aria-label="About the design URL"
          className="text-[#a3a3a2]"
        >
          <HiOutlineInformationCircle size={15} />
        </button>
      </div>
      <input
        id="testElem-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[16px] font-primary text-[10.5px] leading-[12.71px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

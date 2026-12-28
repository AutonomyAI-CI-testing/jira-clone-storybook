import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 pb-5 pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-sm text-[#B5B5B5]">
        UI magician Agent
      </h2>
      <RiSettings3Line size={16} className="shrink-0 text-[#B5B5B5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <RiArrowUpSLine size={14} className="shrink-0 text-[#8B9291]" />
      <p className="text-2xs text-[#8B9291]">From entire frame to a singl...</p>
    </div>

    <div className="mt-[76px] flex items-center gap-[5px]">
      <RiArrowUpSLine size={16} className="shrink-0 text-[#B2B2B1]" />
      <h3 className="font-primary-bold text-sm text-[#B2B2B1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[26px]">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-access-token"
          className="font-primary-bold text-2xs text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <RiInformationLine size={15} className="shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        id="test-card-access-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[11px] h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[18px] text-2xs text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[14px]">
      <div className="flex items-center gap-3">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-2xs text-[#A3A3A2]"
        >
          Design URL
        </label>
        <RiInformationLine size={15} className="shrink-0 text-[#A3A3A2]" />
      </div>
      <input
        id="test-card-design-url"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-2xs text-[#71726E] placeholder:text-[#71726E]"
      />
    </div>

    <div className="ml-6 mt-[23px] flex gap-4">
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

    <h3 className="mt-[46px] font-primary-bold text-sm text-[#B0B0B0]">
      Recent Breakdowns
    </h3>
  </div>
);

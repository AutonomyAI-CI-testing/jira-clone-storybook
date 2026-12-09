import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px]"
  >
    <div className="flex items-center justify-between">
      <span className="leading-[16.34px] text-[#B5B5B5]">UI magician Agent</span>
      <HiOutlineCog
        size={16}
        aria-hidden
        className="shrink-0 text-[#B5B5B5]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <HiChevronUp size={10} aria-hidden className="shrink-0 text-[#8B9291]" />
      <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <HiChevronUp size={14} aria-hidden className="shrink-0 text-[#B2B2B1]" />
      <span className="leading-[16.34px] text-[#B2B2B1]">Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-4">
      <span className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
        Personal Access Token
      </span>
      <HiOutlineInformationCircle
        size={15}
        aria-hidden
        className="shrink-0 text-[#A4A4A3]"
      />
    </div>

    <div className="mt-[12px] flex h-9 w-full items-center border border-[#A5ADAD] bg-[#272822] px-[18px] text-[11.5px] text-[#737470]">
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <div className="mt-[11px] flex items-center gap-4">
      <span className="text-[11.5px] leading-[13.92px] text-[#A3A3A2]">
        Design URL
      </span>
      <HiOutlineInformationCircle
        size={15}
        aria-hidden
        className="shrink-0 text-[#A3A3A2]"
      />
    </div>

    <div className="mt-[11px] flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] text-[#71726E]">
      https://www.figma.com/file/:
    </div>

    <div className="mt-[21px] flex items-center justify-center gap-4">
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]">
        Awesome
      </div>
      <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]">
        Prepare
      </div>
    </div>

    <div className="mt-[48px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </div>
  </div>
);

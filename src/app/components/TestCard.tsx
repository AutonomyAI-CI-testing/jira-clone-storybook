import { MdExpandLess, MdInfoOutline, MdSettings } from "react-icons/md";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-6"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 font-semibold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <MdSettings size={16} aria-hidden className="shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-4 flex items-center gap-3">
      <MdExpandLess size={12} aria-hidden className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] font-semibold text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex items-center gap-3">
      <MdExpandLess size={14} aria-hidden className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-4 font-semibold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-4">
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#a4a4a3]">
        Personal Access Token
      </span>
      <MdInfoOutline size={15} aria-hidden className="shrink-0 text-[#a4a4a3]" />
    </div>
    <div className="mt-2 flex h-[39px] items-center border border-[#A5ADAD] bg-[#272822] px-5">
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-2.5 flex items-center gap-4">
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#a3a3a2]">
        Design URL
      </span>
      <MdInfoOutline size={15} aria-hidden className="shrink-0 text-[#a3a3a2]" />
    </div>
    <div className="mt-2 flex h-[41px] items-center border-2 border-[#929291] bg-[#272822] px-5">
      <span className="text-[10.5px] leading-[13px] font-semibold text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-5 flex justify-center gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-12 text-[13.5px] leading-4 font-semibold text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

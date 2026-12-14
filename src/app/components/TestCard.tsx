import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs text-[#b5b5b5]">UI magician Agent</span>
      <FaCog size={15} aria-hidden className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FaChevronUp size={9} aria-hidden className="shrink-0 text-[#8b9291]" />
      <span className="text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-[9px]">
      <FaChevronUp size={12} aria-hidden className="shrink-0 text-[#b2b2b1]" />
      <span className="text-xs text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <span className="text-2xs text-[#a4a4a3]">Personal Access Token</span>
      <FaInfoCircle size={15} aria-hidden className="shrink-0 text-[#a4a4a3]" />
    </div>
    <div className="mt-2 flex h-9 items-center rounded border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="text-2xs text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-2xs text-[#a3a3a2]">Design URL</span>
      <FaInfoCircle size={15} aria-hidden className="shrink-0 text-[#a3a3a2]" />
    </div>
    <div className="mt-[11px] flex h-[37px] items-center rounded border-2 border-[#929291] bg-[#272822] px-[19px]">
      <span className="text-[10.5px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex items-center justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] text-xs text-[#b0b0b0]">Recent Breakdowns</span>
  </div>
);

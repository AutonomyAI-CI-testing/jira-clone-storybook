import { HiChevronUp, HiOutlineInformationCircle } from "react-icons/hi";
import { MdOutlineSettings } from "react-icons/md";

// Smoke-test reproduction of the "UI magician Agent" Figma frame. The colours
// and sizes below are the design's own values written as arbitrary utilities:
// none of them map onto the repo's semantic tokens, and the request waives
// fidelity. Static by request — no props, no state, no behaviour.
export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#000000] px-5 py-5 font-primary">
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <MdOutlineSettings size={16} aria-hidden="true" className="shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <HiChevronUp size={10} aria-hidden="true" className="shrink-0 text-[#8b9291]" />
      <span className="min-w-0 truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <h3 className="mt-[77px] flex items-center gap-[5px] pl-[6px] font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
      <HiChevronUp size={14} aria-hidden="true" className="shrink-0" />
      Add New Design
    </h3>

    <div className="mt-[31px] flex items-center gap-[23px]">
      <label htmlFor="testElem-token" className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
        Personal Access Token
      </label>
      <HiOutlineInformationCircle size={15} aria-hidden="true" className="shrink-0 text-[#a4a4a3]" />
    </div>
    <input
      id="testElem-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[15px]">
      <label htmlFor="testElem-design-url" className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
        Design URL
      </label>
      <HiOutlineInformationCircle size={15} aria-hidden="true" className="shrink-0 text-[#a3a3a2]" />
    </div>
    <input
      id="testElem-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[21px] flex gap-[17px] pl-[24px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-center text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-center text-[11.5px] leading-[14px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[45px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
} from "react-icons/io5";
import { MdSettings } from "react-icons/md";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-16 pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#B5B5B5]">
        UI magician Agent
      </span>
      <MdSettings aria-hidden size={15} className="text-[#B5B5B5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUpOutline aria-hidden size={10} className="text-[#8B9291]" />
      <span className="font-primary text-[11.5px] leading-[14px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <IoChevronUpOutline aria-hidden size={12} className="text-[#B2B2B1]" />
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[9px]">
      <label
        htmlFor="testElem-token"
        className="font-primary-bold text-[11.5px] leading-[14px] text-[#A4A4A3]"
      >
        Personal Access Token
      </label>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="text-[#A4A4A3]"
      />
    </div>
    <input
      id="testElem-token"
      defaultValue="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[10px] h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] px-2 font-primary text-[11.5px] text-[#737470] outline-none"
    />

    <div className="mt-[11px] flex items-center gap-[9px]">
      <label
        htmlFor="testElem-url"
        className="font-primary-bold text-[11.5px] leading-[14px] text-[#A3A3A2]"
      >
        Design URL
      </label>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="text-[#A3A3A2]"
      />
    </div>
    <input
      id="testElem-url"
      placeholder="https://www.figma.com/file/:"
      className="mt-[10px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-2 font-primary text-[10.5px] text-[#71726E] outline-none placeholder:text-[#71726E]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

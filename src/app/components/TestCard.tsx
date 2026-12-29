import { HiChevronUp, HiOutlineInformationCircle } from "react-icons/hi";
import { IoSettingsOutline } from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-16 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline aria-hidden size={16} className="text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <HiChevronUp aria-hidden size={14} className="text-[#8b9291]" />
        <span className="text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <HiChevronUp aria-hidden size={14} className="text-[#b2b2b1]" />
        <span className="text-[13.5px] text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-[28px] flex items-center gap-1.5">
        <span className="text-[11.5px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <HiOutlineInformationCircle
          aria-hidden
          size={15}
          className="text-[#a4a4a3]"
        />
      </div>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-[39px] w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] text-[#b0b0b0] placeholder:text-[#737470]"
      />

      <div className="mt-[10px] flex items-center gap-1.5">
        <span className="text-[11.5px] text-[#a3a3a2]">Design URL</span>
        <HiOutlineInformationCircle
          aria-hidden
          size={15}
          className="text-[#a3a3a2]"
        />
      </div>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-[11.5px] text-[#b0b0b0] placeholder:text-[#71726e]"
      />

      <div className="mt-[18px] flex justify-center gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-[46px] text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

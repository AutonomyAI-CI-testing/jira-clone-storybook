import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button type="button" aria-label="Settings" className="cursor-pointer">
        <HiOutlineCog aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <HiOutlineChevronUp aria-hidden="true" size={10} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <HiOutlineChevronUp aria-hidden="true" size={12} />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-6 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      <span>Personal Access Token</span>
      <HiOutlineInformationCircle aria-hidden="true" size={15} />
    </div>
    <input
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[11px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-6 text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
      <span>Design URL</span>
      <HiOutlineInformationCircle aria-hidden="true" size={15} />
    </div>
    <input
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</div>
  </div>
);

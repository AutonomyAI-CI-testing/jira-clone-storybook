import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

// Static, self-contained reproduction of the Figma "UI magician Agent" frame
// (254x508). No props, no state and no behaviour - this is a smoke test.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1c1d17] px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <HiOutlineCog aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-4 flex items-center gap-2 text-[#8b9291]">
      <HiChevronUp aria-hidden size={12} />
      <span className="truncate text-[11.5px] leading-[14px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <HiChevronUp aria-hidden size={14} />
      <span className="text-[13.5px] leading-4">Add New Design</span>
    </div>

    <div className="mt-7">
      <label
        htmlFor="testElem-token"
        className="flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        Personal Access Token
        <HiOutlineInformationCircle aria-hidden size={15} />
      </label>
      <input
        id="testElem-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-3">
      <label
        htmlFor="testElem-url"
        className="flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a3a3a2]"
      >
        Design URL
        <HiOutlineInformationCircle aria-hidden size={15} />
      </label>
      <input
        id="testElem-url"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-3 text-[11.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
      />
    </div>

    <div className="ml-6 mt-[22px] flex gap-[17px]">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <p className="mt-12 text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]";

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#0b0b0b] px-5 py-5 text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px]">UI magician Agent</span>
      <FiSettings aria-hidden size={16} className="shrink-0" />
    </div>

    <div className="mt-[18px] flex min-w-0 items-center gap-2 text-[#8b9291]">
      <FiChevronUp aria-hidden size={10} className="shrink-0" />
      <span className="truncate font-primary text-[11.5px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <FiChevronUp aria-hidden size={12} className="shrink-0" />
      <span className="font-primary-bold text-[13.5px]">Add New Design</span>
    </div>

    <div className="mt-[28px] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-[11.5px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden size={15} className="shrink-0" />
      </div>
      <input
        id="test-card-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="h-9 w-full border border-[#a5adad] bg-[#272822] px-3 font-primary text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-[11.5px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden size={15} className="shrink-0" />
      </div>
      <input
        id="test-card-design-url"
        placeholder="https://www.figma.com/file/:"
        className="h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 font-primary text-[11.5px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex justify-end gap-[17px]">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[48px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

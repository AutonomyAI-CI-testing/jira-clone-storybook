import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#000000] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <FiSettings aria-hidden size={15} className="text-[#b5b5b5]" />
    </div>

    <p className="mt-[18px] flex items-center gap-[9px] text-[11.5px] text-[#8b9291]">
      <FiChevronUp aria-hidden size={12} />
      From entire frame to a singl...
    </p>

    <h2 className="mt-20 flex items-center gap-[5px] font-primary-bold text-[13.5px] text-[#b2b2b1]">
      <FiChevronUp aria-hidden size={13} />
      Add New Design
    </h2>

    <div className="mt-7 flex items-center gap-[20px]">
      <span className="text-[11.5px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FiInfo aria-hidden size={15} className="text-[#a4a4a3]" />
    </div>

    <input
      readOnly
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-[36px] w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-[20px]">
      <span className="text-[11.5px] text-[#a3a3a2]">Design URL</span>
      <FiInfo aria-hidden size={15} className="text-[#a3a3a2]" />
    </div>

    <input
      readOnly
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-6 flex gap-[17px] pl-[44px]">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-12 font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

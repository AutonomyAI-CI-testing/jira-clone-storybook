import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionLabels = ["Awesome", "Prepare"] as const;

const actionClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col overflow-auto bg-[#000000] px-5 py-5 font-[Inter,sans-serif]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings
        aria-hidden="true"
        className="shrink-0 text-[#b5b5b5]"
        size={16}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        className="shrink-0 text-[#8b9291]"
        size={10}
      />
      <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <FiChevronUp
        aria-hidden="true"
        className="shrink-0 text-[#b2b2b1]"
        size={12}
      />
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FiInfo
        aria-hidden="true"
        className="shrink-0 text-[#a4a4a3]"
        size={15}
      />
    </div>

    <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] pl-[18px]">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <FiInfo
        aria-hidden="true"
        className="shrink-0 text-[#a3a3a2]"
        size={15}
      />
    </div>

    <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] pl-[18px]">
      <span className="text-[10.5px] font-semibold leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[23px] flex justify-center gap-[17px]">
      {actionLabels.map((label) => (
        <button key={label} type="button" className={actionClass}>
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

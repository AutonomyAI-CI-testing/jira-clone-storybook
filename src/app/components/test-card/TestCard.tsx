import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const ACTION_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-8 font-primary"
  >
    {/* Title row */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings
        aria-hidden
        className="h-4 w-[14px] shrink-0 text-[#b5b5b5]"
      />
    </div>

    {/* Collapsed helper row */}
    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        className="h-[6px] w-[9px] shrink-0 text-[#8b9291]"
      />
      <span className="truncate font-primary-light text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[75px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden
        className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7">
      <div className="flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FiInfo
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <div className="mt-3 flex h-9 w-full items-center border border-[#a5adad] bg-[#272822] px-4">
        <span className="truncate font-primary-light text-[11.5px] leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxxxx
        </span>
      </div>
    </div>

    {/* Design URL */}
    <div className="mt-3">
      <div className="flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]">
          Design URL
        </span>
        <FiInfo
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <div className="mt-3 flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-4">
        <span className="truncate font-primary-light text-[10.5px] leading-[13px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>
    </div>

    {/* Actions */}
    <div className="mt-[22px] flex gap-[17px] pl-6">
      {ACTION_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

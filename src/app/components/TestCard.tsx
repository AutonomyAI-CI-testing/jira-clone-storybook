import { FiChevronDown, FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import cx from "classix";

const fieldClass = "w-full bg-[#272822] font-primary-bold";

const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-xs text-[#8c8078]";

export const TestCard = () => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] bg-[#000000] px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings
        aria-hidden="true"
        size={16}
        className="shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="ml-[3px] mt-[18px] flex items-center gap-[9px]">
      <FiChevronDown
        aria-hidden="true"
        size={14}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="truncate text-xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
      <FiChevronUp
        aria-hidden="true"
        size={14}
        className="shrink-0 text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-sm text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex items-center gap-5">
      <span className="text-xs text-[#a4a4a3]">Personal Access Token</span>
      <FiInfo
        aria-hidden="true"
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>

    <input
      type="text"
      readOnly
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        fieldClass,
        "mt-3 h-[36px] border border-[#a5adad] px-[19px] text-xs text-[#737470]",
        "placeholder:text-[#737470]"
      )}
    />

    <div className="mt-[11px] flex items-center gap-5">
      <span className="text-xs text-[#a3a3a2]">Design URL</span>
      <FiInfo
        aria-hidden="true"
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>

    <input
      type="text"
      readOnly
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className={cx(
        fieldClass,
        "mt-[11px] h-[37px] border-2 border-[#929291] px-[18px] text-2xs text-[#71726e]",
        "placeholder:text-[#71726e]"
      )}
    />

    <div className="ml-6 mt-[22px] flex gap-[17px]">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <p className="mt-[47px] font-primary-bold text-sm text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

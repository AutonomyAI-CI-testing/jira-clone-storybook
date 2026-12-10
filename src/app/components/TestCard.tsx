import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// The frame's palette is a dark olive with no counterpart among the repo's
// semantic tokens — the closest, --DarkNeutral0, is a visibly different shade —
// so its values stay as literals scoped to this component instead of being
// added to app.css.
const fieldBaseClass =
  "flex items-center bg-[#272822] px-[19px] font-primary-bold";

const buttonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1d17] px-5 pb-[62px] pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <FiChevronUp size={10} className="shrink-0 text-[#8b9291]" />
      <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-[5px] pl-[6px]">
      <FiChevronUp size={13} className="shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" />
    </div>
    <div
      className={cx(
        fieldBaseClass,
        "mt-3 h-[36px] border border-[#a5adad] text-[11.5px] leading-[13.92px] text-[#737470]"
      )}
    >
      figd_xxxxxxxxxxxxxxxxxx
    </div>

    <div className="mt-[11px] flex items-center gap-4">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <FiInfo size={15} className="shrink-0 text-[#a3a3a2]" />
    </div>
    <div
      className={cx(
        fieldBaseClass,
        "mt-[11px] h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e]"
      )}
    >
      https://www.figma.com/file/:
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <div className={buttonClass}>Awesome</div>
      <div className={buttonClass}>Prepare</div>
    </div>

    <div className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

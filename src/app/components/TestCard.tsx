import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// A standalone reproduction of a Figma frame. The frame carries its own
// neutral palette, which has no equivalent among the themed semantic tokens,
// so these colours are deliberate arbitrary values.
const headingClass = "font-primary-bold text-[13.5px] leading-[16.34px]";
const labelClass = "font-primary text-[11.5px] leading-[13.92px]";
const fieldClass =
  "w-[211px] bg-[#272822] px-[18px] font-primary text-[11.5px] leading-[13.92px]";
const buttonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1e1e1e] px-5 pt-5 text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className={cx(headingClass, "text-[#b5b5b5]")}>
        UI magician Agent
      </span>
      <FiSettings size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
      <FiChevronUp size={10} />
      <span className={cx(labelClass, "whitespace-nowrap")}>
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp size={12} />
      <span className={cx(headingClass, "text-[#b2b2b1]")}>Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-5">
      <label
        htmlFor="testElem-personal-access-token"
        className={cx(labelClass, "text-[#a4a4a3]")}
      >
        Personal Access Token
      </label>
      <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" />
    </div>
    <input
      id="testElem-personal-access-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        fieldClass,
        "mt-[11px] h-[36px] border border-[#a5adad] text-[#737470] placeholder:text-[#737470]"
      )}
    />

    <div className="mt-[11px] flex items-center gap-5">
      <label
        htmlFor="testElem-design-url"
        className={cx(labelClass, "text-[#a3a3a2]")}
      >
        Design URL
      </label>
      <FiInfo size={15} className="shrink-0 text-[#a3a3a2]" />
    </div>
    <input
      id="testElem-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className={cx(
        fieldClass,
        "mt-[10px] h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-[22px] flex justify-end gap-[17px] pr-[3px]">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <p className={cx(headingClass, "mt-[47px] text-[#b0b0b0]")}>
      Recent Breakdowns
    </p>
  </div>
);

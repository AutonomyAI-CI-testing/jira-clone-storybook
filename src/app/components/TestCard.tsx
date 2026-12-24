import cx from "classix";
import { HiChevronUp, HiCog, HiInformationCircle } from "react-icons/hi";

const rowClassName = "flex items-center gap-2";
const headingClassName = "font-primary-bold text-[13.5px]";
const labelClassName = "font-primary-bold text-[11.5px] text-[#a4a4a3]";
const inputClassName =
  "mt-[12px] w-full bg-[#272822] px-3 text-[11.5px] text-[#737470] placeholder:text-[#737470]";
const actionClassName =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 py-5 font-primary text-[11.5px] text-[#a4a4a3]"
  >
    <div className="flex items-center justify-between">
      <span className={cx(headingClassName, "text-[#b5b5b5]")}>
        UI magician Agent
      </span>
      <HiCog aria-hidden="true" className="text-[16px] text-[#b5b5b5]" />
    </div>

    <div className={cx(rowClassName, "mt-[18px] text-[#8b9291]")}>
      <HiChevronUp aria-hidden="true" className="text-[10px]" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className={cx(rowClassName, "mt-[77px] text-[#b2b2b1]")}>
      <HiChevronUp aria-hidden="true" className="text-[12px]" />
      <span className={headingClassName}>Add New Design</span>
    </div>

    <div className={cx(rowClassName, "mt-[28px]")}>
      <label htmlFor="personal-access-token" className={labelClassName}>
        Personal Access Token
      </label>
      <HiInformationCircle
        aria-hidden="true"
        className="text-[15px] text-[#a4a4a3]"
      />
    </div>
    <input
      id="personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(inputClassName, "h-[36px] border border-[#a5adad]")}
    />

    <div className={cx(rowClassName, "mt-[11px]")}>
      <label htmlFor="design-url" className={labelClassName}>
        Design URL
      </label>
      <HiInformationCircle
        aria-hidden="true"
        className="text-[15px] text-[#a4a4a3]"
      />
    </div>
    <input
      id="design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className={cx(
        inputClassName,
        "h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-[20px] flex gap-[17px]">
      <button type="button" className={actionClassName}>
        Awesome
      </button>
      <button type="button" className={actionClassName}>
        Prepare
      </button>
    </div>

    <span className={cx(headingClassName, "mt-[46px] text-[#b0b0b0]")}>
      Recent Breakdowns
    </span>
  </div>
);

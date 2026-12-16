import cx from "classix";
import { BsChevronUp, BsGear, BsInfoCircle } from "react-icons/bs";

const headingClass = "font-primary-bold text-[13.5px] leading-4";
const labelClass = "font-primary-bold text-[11.5px] leading-[14px]";
const fieldClass = "w-full bg-[#272822] font-primary-bold";
const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1d17] px-5 pt-5 pb-[62px] font-primary"
  >
    <div className="flex items-center justify-between">
      <h2 className={cx(headingClass, "text-[#b5b5b5]")}>UI magician Agent</h2>
      <BsGear size={16} className="shrink-0 text-[#b5b5b5]" aria-hidden="true" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <BsChevronUp
        size={10}
        className="shrink-0 text-[#8b9291]"
        aria-hidden="true"
      />
      <p className={cx(labelClass, "text-[#8b9291]")}>
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <BsChevronUp
        size={12}
        className="shrink-0 text-[#b2b2b1]"
        aria-hidden="true"
      />
      <h3 className={cx(headingClass, "text-[#b2b2b1]")}>Add New Design</h3>
    </div>

    <div className="mt-7 flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className={cx(labelClass, "text-[#a4a4a3]")}
      >
        Personal Access Token
      </label>
      <BsInfoCircle
        size={15}
        className="shrink-0 text-[#a4a4a3]"
        aria-hidden="true"
      />
    </div>
    <input
      id="test-card-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        fieldClass,
        "mt-3 h-9 border border-[#a5adad] pl-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      )}
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className={cx(labelClass, "text-[#a3a3a2]")}
      >
        Design URL
      </label>
      <BsInfoCircle
        size={15}
        className="shrink-0 text-[#a3a3a2]"
        aria-hidden="true"
      />
    </div>
    <input
      id="test-card-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className={cx(
        fieldClass,
        "mt-[11px] h-[37px] border-2 border-[#929291] pl-5 text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-[22px] ml-6 flex gap-4">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h3 className={cx(headingClass, "mt-12 text-[#b0b0b0]")}>
      Recent Breakdowns
    </h3>
  </div>
);

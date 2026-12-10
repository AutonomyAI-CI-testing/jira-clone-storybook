import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const buttonClassName =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "w-[254px] bg-black px-5 pb-16 pt-5",
      "font-primary text-xs text-[#b5b5b5]"
    )}
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold">UI magician Agent</span>
      <FiSettings aria-hidden="true" className="shrink-0" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-2xs text-[#8b9291]">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={10} />
      <span className="truncate">From entire frame to a single component</span>
    </div>

    <p className="mt-20 flex items-center gap-1.5 font-primary-bold text-[#b2b2b1]">
      <FiChevronUp aria-hidden="true" className="shrink-0" size={14} />
      Add New Design
    </p>

    <label
      htmlFor="test-card-personal-access-token"
      className="mt-7 flex items-center gap-2 font-primary-bold text-2xs text-[#a4a4a3]"
    >
      Personal Access Token
      <FiInfo aria-hidden="true" className="shrink-0" size={14} />
    </label>
    <input
      id="test-card-personal-access-token"
      type="text"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        "mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px]",
        "font-primary-light text-2xs text-[#737470] placeholder:text-[#737470]"
      )}
    />

    <label
      htmlFor="test-card-design-url"
      className="mt-3 flex items-center gap-2 font-primary-bold text-2xs text-[#a3a3a2]"
    >
      Design URL
      <FiInfo aria-hidden="true" className="shrink-0" size={14} />
    </label>
    <input
      id="test-card-design-url"
      type="text"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className={cx(
        "mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px]",
        "font-primary-light text-2xs text-[#71726e] placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-5 flex justify-end gap-4">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <p className="mt-11 font-primary-bold text-[#b0b0b0]">Recent Breakdowns</p>
  </div>
);

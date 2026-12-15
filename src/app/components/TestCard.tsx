import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078] hover:bg-[#6f3013] active:bg-[#5f2910]";

const fieldInputClass = "mt-3 h-9 w-full bg-[#272822] px-3 text-[#b5b5b5]";

const fieldLabelClass = "text-[11.5px]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#000000] px-5 py-5 font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</span>
        <FiSettings aria-hidden className="shrink-0 text-[#b5b5b5]" size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-2 pl-1">
        <FiChevronUp
          aria-hidden
          className="shrink-0 text-[#8b9291]"
          size={10}
        />
        <span className="truncate text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-2">
        <FiChevronUp
          aria-hidden
          className="shrink-0 text-[#b2b2b1]"
          size={12}
        />
        <span className="text-[13.5px] text-[#b2b2b1]">Add New Design</span>
      </div>

      <div className="mt-7 flex items-center justify-between">
        <label
          className={cx(fieldLabelClass, "text-[#a4a4a3]")}
          htmlFor="test-card-token"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
      </div>
      <input
        className={cx(
          fieldInputClass,
          "border border-[#a5adad] text-[11.5px] placeholder:text-[#737470]"
        )}
        id="test-card-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        type="text"
      />

      <div className="mt-3 flex items-center justify-between">
        <label
          className={cx(fieldLabelClass, "text-[#a3a3a2]")}
          htmlFor="test-card-url"
        >
          Design URL
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a3a3a2]" size={15} />
      </div>
      <input
        className={cx(
          fieldInputClass,
          "border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
        )}
        id="test-card-url"
        placeholder="https://www.figma.com/file/:"
        type="text"
      />

      <div className="mt-[22px] flex justify-center gap-4">
        <button className={actionButtonClass} type="button">
          Awesome
        </button>
        <button className={actionButtonClass} type="button">
          Prepare
        </button>
      </div>

      <h2 className="mt-12 text-[13.5px] font-normal text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

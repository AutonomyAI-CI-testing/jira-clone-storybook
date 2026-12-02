import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const FIELD_CLASS =
  "mt-3 h-9 w-full bg-[#272822] px-[18px] font-primary-light text-2xs text-[#737470] placeholder:text-[#737470]";

const ACTION_BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#1C1D17] p-5">
    <div className="flex items-start justify-between gap-2">
      <h2 className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <FiSettings aria-hidden className="shrink-0 text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FiChevronUp aria-hidden className="shrink-0 text-[#8b9291]" size={12} />
      <span className="font-primary-light text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FiChevronUp aria-hidden className="shrink-0 text-[#b2b2b1]" size={12} />
      <span className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-2xs text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={`${FIELD_CLASS} border border-[#a5adad]`}
      />
    </div>

    <div className="mt-3">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-2xs text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden className="shrink-0 text-[#a3a3a2]" size={15} />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={`${FIELD_CLASS} border-2 border-[#929291]`}
      />
    </div>

    <div className="mt-5 flex gap-4">
      <button type="button" className={ACTION_BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={ACTION_BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h2 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

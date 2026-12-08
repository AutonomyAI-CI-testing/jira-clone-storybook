import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

// Replica of the "UI magician Agent" Figma frame
// (task/attachments/1/1-figma). The frame carries its own dark palette, which
// has no counterpart in the app's semantic tokens, so its values are used here
// directly. Fixed-size and self-contained: no props, no state, no data.
const FIELD_CLASS =
  "w-[211px] border-2 bg-[#272822] px-4 text-2xs font-primary-bold";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-2xs font-primary-bold text-[#8c8078]";

const LABEL_CLASS = "text-2xs font-primary-bold";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] bg-black px-5 pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h2 className="text-xs font-primary-bold text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button type="button" aria-label="Settings" className="text-[#a5adad]">
        <FaCog size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FaChevronUp size={8} className="text-[#8b9291]" aria-hidden="true" />
      <span className={cx(LABEL_CLASS, "text-[#8b9291]")}>
        From entire frame to a singl...
      </span>
    </div>

    <h3 className="mt-[75px] flex items-center gap-2 text-xs font-primary-bold text-[#b2b2b1]">
      <FaChevronUp size={12} aria-hidden="true" />
      Add New Design
    </h3>

    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className={cx(LABEL_CLASS, "text-[#a4a4a3]")}
      >
        Personal Access Token
      </label>
      <FaInfoCircle
        size={15}
        role="img"
        aria-label="More information about the personal access token"
        className="text-[#a5adad]"
      />
    </div>
    <input
      id="test-card-token"
      type="text"
      autoComplete="off"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={cx(
        FIELD_CLASS,
        "mt-[10px] h-9 border-[#a5adad] text-[#737470] placeholder:text-[#737470]"
      )}
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-url"
        className={cx(LABEL_CLASS, "text-[#a3a3a2]")}
      >
        Design URL
      </label>
      <FaInfoCircle
        size={15}
        role="img"
        aria-label="More information about the design URL"
        className="text-[#a5adad]"
      />
    </div>
    <input
      id="test-card-url"
      type="text"
      autoComplete="off"
      placeholder="https://www.figma.com/file/:"
      className={cx(
        FIELD_CLASS,
        "mt-[9px] h-[37px] border-[#929291] text-[#71726e] placeholder:text-[#71726e]"
      )}
    />

    <div className="mt-[23px] flex items-center gap-[17px] pl-6">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] text-xs font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

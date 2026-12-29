import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8c8078] hover:bg-[#9a4420] active:bg-[#6f3013]";

/**
 * A self-contained reproduction of the "UI magician Agent" frame: a dark panel
 * with a settings header, a collapsed row, two labelled fields and two buttons.
 *
 * It takes no props, holds no state and wires no handlers, so it renders the
 * same content wherever it is placed. Colours and type sizes are the frame's own
 * values rather than the app's semantic tokens, because the frame's dark palette
 * is not one of the app's six themes.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pb-6 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-4 flex items-center gap-2">
      <FiChevronUp aria-hidden size={10} className="text-[#8b9291]" />
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={14} className="text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7">
      <div className="flex items-center justify-between">
        <label
          htmlFor="testcard-token"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <FiInfo aria-hidden size={15} className="text-[#a4a4a3]" />
      </div>
      <input
        id="testcard-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full bg-[#272822] px-3 font-primary-bold text-[11.5px] text-[#737470] outline outline-1 outline-[#a5adad] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-3">
      <div className="flex items-center gap-4">
        <label
          htmlFor="testcard-design-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo aria-hidden size={15} className="text-[#a3a3a2]" />
      </div>
      <input
        id="testcard-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 w-full bg-[#272822] px-3 font-primary-bold text-[10.5px] text-[#71726e] outline outline-2 outline-[#929291] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-5 flex gap-4 pl-6">
      {["Awesome", "Prepare"].map((label) => (
        <button key={label} type="button" className={BUTTON_CLASS}>
          {label}
        </button>
      ))}
    </div>

    <span className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * The "Add New Design" panel from the Figma frame, as a self-contained component.
 *
 * It takes no props and reads nothing from the app. Its colours and sizes come
 * from the design's extracted style guide rather than from the semantic token
 * set, because this palette has no counterpart among those tokens; the values
 * are written as arbitrary Tailwind classes so the panel renders the same in
 * every theme.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1d17] px-5 py-5 font-primary text-[11.5px] leading-[14px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px]">UI magician Agent</span>
      <FiSettings
        aria-hidden="true"
        className="h-4 w-4 shrink-0 text-[#8c8078]"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
      <FiChevronUp aria-hidden="true" className="h-2.5 w-2.5 shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <h2 className="mt-[76px] flex items-center gap-[9px] font-primary-bold text-[13.5px] text-[#b2b2b1]">
      <FiChevronUp aria-hidden="true" className="h-3 w-3 shrink-0" />
      Add New Design
    </h2>

    <label
      htmlFor="testcard-access-token"
      className="mt-7 flex items-center gap-[18px] text-[#a4a4a3]"
    >
      Personal Access Token
      <FiInfo aria-hidden="true" className="h-[15px] w-[15px] shrink-0" />
    </label>
    <input
      id="testcard-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470] focus:outline-none"
    />

    <label
      htmlFor="testcard-design-url"
      className="mt-3 flex items-center gap-[18px] text-[#a3a3a2]"
    >
      Design URL
      <FiInfo aria-hidden="true" className="h-[15px] w-[15px] shrink-0" />
    </label>
    <input
      id="testcard-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e] focus:outline-none"
    />

    <div className="mt-6 flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078] hover:brightness-110 active:brightness-95"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078] hover:brightness-110 active:brightness-95"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-12 font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

export default TestCard;

import { FiChevronDown, FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained and prop-less: it holds no state and performs no
 * actions, so the text fields are real inputs left empty and showing the
 * frame's placeholder copy.
 *
 * Colours are the frame's own values written as arbitrary Tailwind values,
 * because the repo's token layer is a semantic, five-theme palette with no
 * role for these olive and brown tones.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pt-5 pb-6"
  >
    <div className="flex items-start justify-between gap-4">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings size={14} className="text-[#b5b5b5]" aria-hidden="true" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronDown
        size={10}
        className="shrink-0 text-[#8b9291]"
        aria-hidden="true"
      />
      <span className="font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[83px] flex items-center gap-2">
      <FiChevronUp
        size={12}
        className="shrink-0 text-[#b2b2b1]"
        aria-hidden="true"
      />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-3">
      <label
        htmlFor="testElem-personal-access-token"
        className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <FiInfo size={15} className="text-[#a4a4a3]" aria-hidden="true" />
    </div>

    <input
      id="testElem-personal-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-3 font-primary text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-3">
      <label
        htmlFor="testElem-design-url"
        className="font-primary text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <FiInfo size={15} className="text-[#a3a3a2]" aria-hidden="true" />
    </div>

    <input
      id="testElem-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-9 w-full rounded-none border-2 border-[#929291] bg-[#272822] px-3 font-primary text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex justify-end gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px]">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

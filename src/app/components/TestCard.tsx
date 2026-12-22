import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Self-contained smoke-test card built from the "Test Page - Simple" Figma
// frame (254 x 508). Colours are the design's own literals rather than repo
// tokens, because the frame is an external dark design and no repo token is
// within range of these values.
const labelClass = "font-primary-bold text-2xs text-[#a4a4a3]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#000000] px-5 pt-5 pb-16 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings size={16} className="text-[#b5b5b5]" aria-hidden="true" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 pl-1">
      <FiChevronUp size={12} className="text-[#8b9291]" aria-hidden="true" />
      <span className="truncate font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[60px] flex items-center gap-2">
      <FiChevronUp size={14} className="text-[#b2b2b1]" aria-hidden="true" />
      <span className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-6 flex items-center gap-2">
      <span className={labelClass}>Personal Access Token</span>
      <FiInfo size={15} className="text-[#a4a4a3]" aria-hidden="true" />
    </div>

    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2 h-9 w-full border border-[#a5adad] bg-[#272822] px-2 text-2xs text-[#b5b5b5] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-2">
      <span className={labelClass}>Design URL</span>
      <FiInfo size={15} className="text-[#a3a3a2]" aria-hidden="true" />
    </div>

    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-2 h-9 w-full border-2 border-[#929291] bg-[#272822] px-2 text-2xs text-[#b5b5b5] placeholder:text-[#71726e]"
    />

    <div className="mt-6 flex justify-center gap-4">
      <button
        type="button"
        className="h-9 w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-9 w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

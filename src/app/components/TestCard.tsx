import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

// A self-contained smoke test: it reproduces the "UI magician Agent" panel from a
// Figma frame. It takes no props and nothing in the app renders it.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1c1c] px-5 py-5 font-primary text-font-inverse"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-sm text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FaCog aria-hidden size={14} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
      <FaChevronUp aria-hidden size={10} />
      <span className="truncate font-primary-bold text-2xs">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[#b2b2b1]">
      <FaChevronUp aria-hidden size={12} />
      <span className="font-primary-bold text-sm">Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-2 text-[#a4a4a3]">
      <label
        htmlFor="testcard-access-token"
        className="font-primary-bold text-2xs"
      >
        Personal Access Token
      </label>
      <FaInfoCircle aria-hidden size={12} />
    </div>
    <input
      id="testcard-access-token"
      className="mt-[10px] h-[39px] w-full border border-[#a5adad] bg-[#272822] px-3 font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470]"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      readOnly
    />

    <div className="mt-[10px] flex items-center gap-2 text-[#a3a3a2]">
      <label
        htmlFor="testcard-design-url"
        className="font-primary-bold text-2xs"
      >
        Design URL
      </label>
      <FaInfoCircle aria-hidden size={12} />
    </div>
    <input
      id="testcard-design-url"
      className="mt-[9px] h-[41px] w-full border border-[#929291] bg-[#272822] px-3 font-primary-bold text-2xs text-[#71726e] placeholder:text-[#71726e]"
      placeholder="https://www.figma.com/file/:"
      readOnly
    />

    <div className="mt-[19px] flex justify-center gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078] hover:bg-[#9a4520] active:bg-[#6f3013]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078] hover:bg-[#9a4520] active:bg-[#6f3013]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[45px] font-primary-bold text-sm text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

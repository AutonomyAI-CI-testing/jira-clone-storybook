import { HiChevronUp, HiCog, HiInformationCircle } from "react-icons/hi";

// Smoke-test reproduction of the "UI magician Agent" Figma frame. It is a
// fixed dark panel from an external tool, so its colours are literal values
// rather than the app's semantic tokens, and it takes no props.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-14 pt-5"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-sm text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Open settings"
        className="cursor-pointer text-[#b5b5b5]"
      >
        <HiCog aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <HiChevronUp
        aria-hidden
        size={12}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="font-primary text-xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <HiChevronUp aria-hidden size={14} className="shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-sm text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[30px]">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-elem-token"
          className="font-primary-bold text-xs text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <HiInformationCircle
          aria-hidden
          size={15}
          className="text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-elem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 font-primary text-xs text-[#b5b5b5] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[10px]">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-elem-url"
          className="font-primary-bold text-xs text-[#a3a3a2]"
        >
          Design URL
        </label>
        <HiInformationCircle
          aria-hidden
          size={15}
          className="text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-elem-url"
        type="text"
        placeholder="https://www.figma.com/file/"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 font-primary text-xs text-[#b5b5b5] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex gap-4 pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-sm text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

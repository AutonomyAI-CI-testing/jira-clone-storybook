import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * Self-contained reproduction of the "UI magician Agent" settings panel from
 * the Test Page Figma frame. Smoke test only: no props, no state, no handlers.
 * Colours are the frame's literal values because the repo's semantic token set
 * has no match for them.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-black px-5 pb-14 pt-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <IoSettingsOutline
        aria-hidden
        className="mt-0.5 h-4 w-4 shrink-0 text-[#b5b5b5]"
      />
    </div>

    <div className="mt-4 flex items-center gap-1.5">
      <IoChevronUp aria-hidden className="h-2 w-2 shrink-0 text-[#8b9291]" />
      <p className="truncate font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[76px] flex items-center gap-1.5">
      <IoChevronUp aria-hidden className="h-3 w-3 shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-8">
      <div className="flex items-center justify-between">
        <label
          htmlFor="test-card-token"
          className="font-primary-bold text-2xs text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <IoInformationCircleOutline
          aria-hidden
          className="h-4 w-4 shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="test-card-token"
        readOnly
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full border border-[#a5adad] bg-[#272822] px-2 font-primary-bold text-2xs text-[#737470] outline-none"
      />
    </div>

    <div className="mt-4">
      <div className="flex items-center gap-2">
        <label
          htmlFor="test-card-url"
          className="font-primary-bold text-2xs text-[#a3a3a2]"
        >
          Design URL
        </label>
        <IoInformationCircleOutline
          aria-hidden
          className="h-4 w-4 shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="test-card-url"
        readOnly
        defaultValue="https://www.figma.com/file/:"
        className="mt-2 h-9 w-full border-2 border-[#929291] bg-[#272822] px-2 font-primary-bold text-2xs text-[#71726e] outline-none"
      />
    </div>

    <div className="mt-6 flex gap-4 pl-6">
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

    <h3 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

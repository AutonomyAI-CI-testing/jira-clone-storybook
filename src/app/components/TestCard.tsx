import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma test
 * frame. Deliberately self-contained: it takes no props and holds no state.
 *
 * The frame's palette is a warm olive/grey set with no equivalent among this
 * repo's semantic tokens (its darks are cool blue-greys), so the colours below
 * are written as literal values that match the design.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary-bold text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px]">UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center justify-center text-[#b5b5b5]"
      >
        <IoSettingsOutline size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[18px] flex min-w-0 items-center gap-2 text-[#8b9291]">
      <IoChevronUp size={10} aria-hidden="true" className="shrink-0" />
      <span
        className="truncate text-[11.5px] leading-[13.92px]"
        title="From entire frame to a single design"
      >
        From entire frame to a single design
      </span>
    </div>

    <div className="mt-[83px] flex items-center gap-1.5 text-[#b2b2b1]">
      <IoChevronUp size={12} aria-hidden="true" className="shrink-0" />
      <span className="text-[13.5px] leading-[16.34px]">Add New Design</span>
    </div>

    <div className="mt-6 flex items-center gap-4 text-[#a4a4a3]">
      <span className="text-[11.5px] leading-[13.92px]">
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        size={15}
        aria-hidden="true"
        className="shrink-0"
      />
    </div>
    <input
      readOnly
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-5 text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-2 flex items-center gap-4 text-[#a3a3a2]">
      <span className="text-[11.5px] leading-[13.92px]">Design URL</span>
      <IoInformationCircleOutline
        size={15}
        aria-hidden="true"
        className="shrink-0"
      />
    </div>
    <input
      readOnly
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-4 pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-12 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

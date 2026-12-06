import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static rebuild of the "UI magician Agent" Figma frame.
 *
 * Smoke test only: no props, no state and no behaviour. The two inputs and the
 * two buttons are presentational, so they carry accessible names but no handlers.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pb-6 pt-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FiSettings aria-hidden className="shrink-0 text-[#b5b5b5]" size={16} />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <FiChevronUp
          aria-hidden
          className="shrink-0 text-[#8b9291]"
          size={12}
        />
        <span className="truncate font-primary text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-1.5">
        <FiChevronUp
          aria-hidden
          className="shrink-0 text-[#b2b2b1]"
          size={14}
        />
        <span className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <label
        htmlFor="testElem-access-token"
        className="mt-8 flex items-center gap-2.5 font-primary text-2xs text-[#a4a4a3]"
      >
        Personal Access Token
        <FiInfo aria-hidden className="shrink-0" size={15} />
      </label>
      <input
        id="testElem-access-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-4 font-primary text-2xs text-[#737470] placeholder:text-[#737470]"
      />

      <label
        htmlFor="testElem-design-url"
        className="mt-3 flex items-center gap-2.5 font-primary text-2xs text-[#a3a3a2]"
      >
        Design URL
        <FiInfo aria-hidden className="shrink-0" size={15} />
      </label>
      <input
        id="testElem-design-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 w-full border-2 border-[#929291] bg-[#272822] px-4 font-primary text-2xs text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-6 flex justify-center gap-4">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
}

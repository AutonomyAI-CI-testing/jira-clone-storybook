import { BsCaretUpFill } from "react-icons/bs";
import { HiOutlineCog, HiOutlineInformationCircle } from "react-icons/hi";

/**
 * Smoke-test card: reproduces the "UI magician Agent" panel from the Test Page
 * Figma frame. Self-contained — no props, no state, no data.
 *
 * The frame's palette (a dark olive panel, near-black fields, rust buttons) has
 * no counterpart in the app's semantic tokens, so those values are written as
 * arbitrary Tailwind classes here rather than added to the shared stylesheet.
 */
export const TestCard = (): JSX.Element => {
  const actionButtonClass =
    "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 pb-16 pt-5 font-primary-bold text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <HiOutlineCog aria-hidden className="h-4 w-4 shrink-0" />
      </div>

      <div className="mt-2 flex items-center gap-2">
        <BsCaretUpFill
          aria-hidden
          className="h-[5px] w-2 shrink-0 text-[#8b9291]"
        />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <BsCaretUpFill
          aria-hidden
          className="h-2 w-3 shrink-0 text-[#b2b2b1]"
        />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7">
        <div className="flex items-center justify-between">
          <label
            htmlFor="test-card-token"
            className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <HiOutlineInformationCircle
            aria-hidden
            className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="test-card-design-url"
            className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <HiOutlineInformationCircle
            aria-hidden
            className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="test-card-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-9 w-full border-2 border-[#929291] bg-[#272822] px-3 text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <button type="button" className={actionButtonClass}>
          Awesome
        </button>
        <button type="button" className={actionButtonClass}>
          Prepare
        </button>
      </div>

      <h2 className="mt-12 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

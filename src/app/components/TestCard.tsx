import { BsChevronUp, BsGear, BsInfoCircle } from "react-icons/bs";

const ACTION_BUTTON_CLASSES =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078] transition-colors duration-100 hover:bg-[#9a4520] active:bg-[#6f3013]";

const ACTIONS = ["Awesome", "Prepare"];

/**
 * Standalone reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained on purpose: no props, no state and no handlers. Values are the
 * design's own literal colours and sizes (the frame's palette and Inter
 * typeface sit outside this app's semantic token contract), so the card looks
 * the same in every theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1c1d17] pb-[62px] text-left font-primary-bold"
  >
    {/* Top strip of the panel */}
    <div className="h-[9px] bg-[#161613]" />

    <div className="px-5">
      {/* Header */}
      <div className="mt-[11px] flex items-start justify-between">
        <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <button
          type="button"
          aria-label="Settings"
          className="rounded text-[#b5b5b5] hover:text-[#dcdcdc]"
        >
          <BsGear aria-hidden size={16} />
        </button>
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-1.5">
        <BsChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-[#8b9291]"
        />
        <p className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      {/* Section header */}
      <div className="mt-[77px] flex items-center gap-2">
        <BsChevronUp
          aria-hidden
          size={14}
          className="shrink-0 text-[#b2b2b1]"
        />
        <h2 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      {/* Field: Personal Access Token */}
      <div className="mt-[28px]">
        <div className="flex items-center gap-2">
          <label
            htmlFor="personal-access-token"
            className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <BsInfoCircle
            aria-hidden
            size={15}
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="personal-access-token"
          name="personal-access-token"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#dcdcdc] placeholder:text-[#737470]"
        />
      </div>

      {/* Field: Design URL */}
      <div className="mt-[11px]">
        <div className="flex items-center gap-2">
          <label
            htmlFor="design-url"
            className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <BsInfoCircle
            aria-hidden
            size={15}
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="design-url"
          name="design-url"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#dcdcdc] placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex gap-4 pl-6">
        {ACTIONS.map((action) => (
          <button key={action} type="button" className={ACTION_BUTTON_CLASSES}>
            {action}
          </button>
        ))}
      </div>

      {/* Footer heading */}
      <h2 className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  </div>
);

import { HiChevronUp, HiOutlineCog, HiOutlineInformationCircle } from "react-icons/hi";

/**
 * Standalone reproduction of the supplied Figma frame ("UI magician Agent").
 *
 * Self-contained smoke test: no props, no state, no data. Colours and sizes are
 * the frame's own values rather than the app's semantic tokens, because the
 * frame's dark palette has no counterpart in the theme layer. This is not a
 * product surface and is deliberately not wired into the app.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] min-h-[508px] flex-col bg-[#000000] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    {/* Header */}
    <div className="flex h-4 items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <HiOutlineCog aria-hidden size={16} className="shrink-0 text-[#b5b5b5]" />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex h-[14px] items-center gap-2">
      <HiChevronUp aria-hidden size={10} className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-[77px] flex h-4 items-center gap-2">
      <HiChevronUp aria-hidden size={12} className="shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-[28px] flex h-[14px] items-center gap-4">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <HiOutlineInformationCircle
        aria-hidden
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      readOnly
      aria-label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] w-[211px] border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none"
    />

    {/* Design URL */}
    <div className="mt-[11px] flex h-[14px] items-center gap-4">
      <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <HiOutlineInformationCircle
        aria-hidden
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>
    <input
      readOnly
      aria-label="Design URL"
      value="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] outline-none"
    />

    {/* Actions */}
    <div className="mt-[23px] flex gap-[17px] pl-6">
      {["Awesome", "Prepare"].map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    {/* Recent Breakdowns */}
    <span className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

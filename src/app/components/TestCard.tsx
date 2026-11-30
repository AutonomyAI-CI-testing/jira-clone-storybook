import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

const ACTIONS = ["Awesome", "Prepare"];

// Static reproduction of the "UI magician Agent" Figma frame. Smoke test only:
// no props, no state, and no screen in the app renders it. Colours are the
// frame's own literal values rather than the app's semantic tokens, because
// this is a fixed dark surface from another product and must not repaint with
// the active theme.
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1a1a1a] px-5 pt-5 pb-5 font-sans"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16px] font-semibold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <HiOutlineCog size={16} className="shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <HiChevronUp size={12} className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] font-semibold text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-2">
      <HiChevronUp size={14} className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16px] font-semibold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#a4a4a3]">
        Personal Access Token
      </span>
      <HiOutlineInformationCircle
        size={15}
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>

    <div className="mt-[12px] flex h-9 w-full items-center border border-[#a5adad] bg-[#272822] px-[19px]">
      <span className="truncate text-[11.5px] leading-[14px] font-semibold text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[11px] flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#a3a3a2]">
        Design URL
      </span>
      <HiOutlineInformationCircle
        size={15}
        className="shrink-0 text-[#a3a3a2]"
      />
    </div>

    <div className="mt-[11px] flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
      <span className="truncate text-[10.5px] leading-[13px] font-semibold text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {ACTIONS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] font-semibold text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <div className="mt-[46px] text-[13.5px] leading-[16px] font-semibold text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static reproduction of the "UI magician Agent" panel from the Test Page Figma
 * frame. Deliberately self-contained and prop-less: it is a smoke test of the
 * design-to-code path, not a feature wired into the app.
 *
 * The values below are the frame's own, taken from its style guide
 * (task/attachments/1/1-figma/style.md). They are the frame's dark palette and
 * have no equivalent in the app's semantic tokens, so they stay as literals.
 */

const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-[20px] pb-[62px] pt-[20px] font-[Inter,sans-serif]"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden className="h-[16px] w-[14px] text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <FaChevronUp
          aria-hidden
          className="h-[5px] w-[8px] shrink-0 text-[#8b9291]"
        />
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px]">
        <FaChevronUp
          aria-hidden
          className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]"
        />
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-[8px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <FaInfoCircle
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>

      <div className="mt-[12px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-[11px] flex items-center gap-[8px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <FaInfoCircle
          aria-hidden
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>

      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-[20px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-[22px] flex items-center gap-[17px] pl-[24px]">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <span className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

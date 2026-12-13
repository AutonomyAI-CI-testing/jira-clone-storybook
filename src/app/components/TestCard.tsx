import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * A self-contained rendering of the "UI magician Agent" panel from the attached
 * Figma frame. It takes no props and holds no state: the fields and buttons are
 * static, so nothing here is wired to an action.
 *
 * The frame's palette (near-black canvas, brown buttons, warm greys) has no
 * counterpart in the semantic token set, so its colours are written as literal
 * values and the card looks the same in every theme. Type uses the repo's own
 * families and scale, which approximate the frame's Inter sizes.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 py-5 font-primary-bold text-[#B5B5B5]"
  >
    <div className="flex items-start justify-between">
      <p className="text-xs">UI magician Agent</p>
      <FaCog aria-hidden size={14} className="mt-0.5" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[#8B9291]">
      <FaChevronUp aria-hidden size={8} className="shrink-0" />
      <p className="truncate text-2xs">From entire frame to a singl...</p>
    </div>

    <div className="mt-[76px] flex items-center gap-2 text-[#B2B2B1]">
      <FaChevronUp aria-hidden size={12} className="shrink-0" />
      <p className="text-xs">Add New Design</p>
    </div>

    <div className="mt-7 flex items-center gap-2 text-[#A4A4A3]">
      <p className="text-2xs">Personal Access Token</p>
      <FaInfoCircle aria-hidden size={15} className="shrink-0" />
    </div>
    <div className="mt-3 flex h-9 w-full items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
      <p className="truncate text-2xs text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </p>
    </div>

    <div className="mt-3 flex items-center gap-2 text-[#A3A3A2]">
      <p className="text-2xs">Design URL</p>
      <FaInfoCircle aria-hidden size={15} className="shrink-0" />
    </div>
    <div className="mt-3 flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
      <p className="truncate text-2xs text-[#71726E]">
        https://www.figma.com/file/:
      </p>
    </div>

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-2xs text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-2xs text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-12 text-xs text-[#B0B0B0]">Recent Breakdowns</p>
  </div>
);

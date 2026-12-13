import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card reproducing the "UI magician Agent" Figma frame.
 *
 * Self-contained and prop-less on purpose: it is a static picture of the frame,
 * not a reusable building block. Sizes, colours and spacing are read from the
 * frame's extracted style guide and are deliberately approximate.
 *
 * The frame's palette is not part of the app's semantic token set, and adding
 * it would mean touching the theme files, so the values below are written as
 * arbitrary Tailwind values. That is a knowing exception for this one throwaway
 * file and is not the pattern to copy into shipping UI.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1c1d17] px-5 pt-5 pb-[60px] font-primary text-[11.5px] leading-[1.2] text-[#b5b5b5]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px]">UI magician Agent</span>
        <FiSettings aria-hidden size={16} />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
        <FiChevronUp aria-hidden size={12} />
        <span>From entire frame to a singl...</span>
      </div>

      {/* Add New Design */}
      <div className="mt-[76px] flex items-center gap-[5px] text-[#b2b2b1]">
        <FiChevronUp aria-hidden size={14} />
        <span className="font-primary-bold text-[13.5px]">Add New Design</span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-2 text-[#a4a4a3]">
        <span>Personal Access Token</span>
        <FiInfo aria-hidden size={15} />
      </div>
      <div className="mt-[12px] flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="truncate text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
      </div>

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-2 text-[#a3a3a2]">
        <span>Design URL</span>
        <FiInfo aria-hidden size={15} />
      </div>
      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[19px]">
        <span className="truncate text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex items-center justify-center gap-[17px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[46px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

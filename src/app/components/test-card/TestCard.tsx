import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

/**
 * Smoke test for the design-to-code path: a static reproduction of the
 * "UI magician Agent" Figma frame. No props, no state, no behaviour.
 *
 * The frame is a dark mock, so its own values are used directly as Tailwind
 * classes rather than the app's theme tokens (see the task plan).
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black font-primary-bold text-[11.5px] text-[#b5b5b5]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="text-[13.5px]">UI magician Agent</span>
        <RiSettings3Line size={16} className="text-[#b5b5b5]" />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-4 flex items-center gap-2 px-5 text-[#8b9291]">
        <RiArrowUpSLine size={14} />
        <span>From entire frame to a singl...</span>
      </div>

      {/* Add New Design */}
      <div className="mt-16 flex items-center gap-2 px-5 text-[#b2b2b1]">
        <RiArrowUpSLine size={14} />
        <span className="text-[13.5px]">Add New Design</span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-7 px-5">
        <div className="flex items-center gap-2 text-[#a4a4a3]">
          <span>Personal Access Token</span>
          <RiInformationLine size={15} />
        </div>
        <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] px-[19px]">
          <span className="text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
        </div>
      </div>

      {/* Design URL */}
      <div className="mt-3 px-5">
        <div className="flex items-center gap-2 text-[#a3a3a2]">
          <span>Design URL</span>
          <RiInformationLine size={15} />
        </div>
        <div className="mt-3 flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-5">
          <span className="text-[10.5px] text-[#71726e]">
            https://www.figma.com/file/:
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex justify-center gap-4 px-5">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-12 px-5 text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

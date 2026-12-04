import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

// Type scale taken from the Figma style guide: 13.5/16.34 for headings,
// 11.5/13.92 for labels and button text, 10.5/12.71 for the URL placeholder.
const TEXT_TITLE = "text-[13.5px] leading-[16.34px]";
const TEXT_LABEL = "text-[11.5px] leading-[13.92px]";

const BUTTON =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pt-5"
  >
    {/* Title row */}
    <div className="flex items-center justify-between">
      <span className={`${TEXT_TITLE} text-[#b5b5b5]`}>UI magician Agent</span>
      <IoSettingsOutline aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUp aria-hidden size={10} className="text-[#8b9291]" />
      <span className={`${TEXT_LABEL} text-[#8b9291]`}>
        From entire frame to a singl...
      </span>
    </div>

    {/* Section: Add New Design */}
    <div className="mt-[77px] flex items-center gap-[9px]">
      <IoChevronUp aria-hidden size={14} className="text-[#b2b2b1]" />
      <span className={`${TEXT_TITLE} text-[#b2b2b1]`}>Add New Design</span>
    </div>

    {/* Field: Personal Access Token */}
    <div className="mt-[28px] flex items-center gap-[10px]">
      <span className={`${TEXT_LABEL} text-[#a4a4a3]`}>
        Personal Access Token
      </span>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="text-[#a4a4a3]"
      />
    </div>
    <div className="mt-[12px] flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
      <span className={`${TEXT_LABEL} text-[#737470]`}>
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    {/* Field: Design URL */}
    <div className="mt-[11px] flex items-center gap-[10px]">
      <span className={`${TEXT_LABEL} text-[#a3a3a2]`}>Design URL</span>
      <IoInformationCircleOutline
        aria-hidden
        size={15}
        className="text-[#a3a3a2]"
      />
    </div>
    <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5">
      <span className="text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    {/* Actions — inert placeholders, nothing is wired up in this mock-up */}
    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button
        type="button"
        disabled
        title="Not wired up in this mock-up"
        className={BUTTON}
      >
        Awesome
      </button>
      <button
        type="button"
        disabled
        title="Not wired up in this mock-up"
        className={BUTTON}
      >
        Prepare
      </button>
    </div>

    {/* Section: Recent Breakdowns */}
    <span className={`mt-[46px] ${TEXT_TITLE} text-[#b0b0b0]`}>
      Recent Breakdowns
    </span>
  </div>
);

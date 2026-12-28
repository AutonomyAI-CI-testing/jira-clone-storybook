import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke-test card: a self-contained recreation of the "UI magician Agent" panel
 * from the Figma frame. It takes no props, holds no state and is not wired into
 * any screen — the frame's literal colours and sizes are used as arbitrary
 * Tailwind values because this standalone dark panel has no equivalent in the
 * app's semantic token set.
 */

const HEADING_CLASS = "text-[13.5px] font-semibold leading-[16.34px]";
const LABEL_CLASS = "text-[11.5px] font-semibold leading-[13.92px]";
const FIELD_CLASS =
  "flex w-[211px] items-center bg-[#272822] px-[18px] text-[11.5px] font-semibold leading-[13.92px]";
const ACTION_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-semibold leading-[13.92px] text-[#8C8078]";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-[Inter,sans-serif]"
  >
    <div className="flex items-center justify-between">
      <span className={`${HEADING_CLASS} text-[#B5B5B5]`}>
        UI magician Agent
      </span>
      <FaCog aria-hidden className="text-[#B5B5B5]" size={14} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <FaChevronUp aria-hidden className="text-[#8B9291]" size={8} />
      <span className={`${LABEL_CLASS} text-[#8B9291]`}>
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[3px]">
      <FaChevronUp aria-hidden className="text-[#B2B2B1]" size={12} />
      <span className={`${HEADING_CLASS} text-[#B2B2B1]`}>Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-[13px]">
      <span className={`${LABEL_CLASS} text-[#A4A4A3]`}>
        Personal Access Token
      </span>
      <FaInfoCircle aria-hidden className="text-[#A4A4A3]" size={15} />
    </div>
    <div className={`${FIELD_CLASS} mt-[10px] h-9 border border-[#A5ADAD]`}>
      <span className="text-[#737470]">figd_xxxxxxxxxxxxxxxxxx</span>
    </div>

    <div className="mt-[13px] flex items-center gap-[15px]">
      <span className={`${LABEL_CLASS} text-[#A3A3A2]`}>Design URL</span>
      <FaInfoCircle aria-hidden className="text-[#A3A3A2]" size={15} />
    </div>
    <div
      className={`${FIELD_CLASS} mt-[11px] h-[37px] border-2 border-[#929291]`}
    >
      <span className="text-[10.5px] leading-[12.71px] text-[#71726E]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="mt-[23px] flex gap-[17px] pl-6">
      {ACTION_LABELS.map((label) => (
        <button key={label} type="button" className={ACTION_CLASS}>
          {label}
        </button>
      ))}
    </div>

    <h2 className={`mt-[46px] ${HEADING_CLASS} text-[#B0B0B0]`}>
      Recent Breakdowns
    </h2>
  </div>
);

import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

/**
 * Static reproduction of the "UI magician Agent" panel from the reference
 * design. Standalone: it takes no props, holds no state and consumes no app
 * theme tokens — the design's own dark palette is written where it is used.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#000000] p-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="shrink-0 text-[#8b9291]" />
      <span className="truncate font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <FieldLabel
      className="mt-[28px]"
      label="Personal Access Token"
      colorClassName="text-[#a4a4a3]"
    />
    <input
      readOnly
      aria-label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2.5 h-[39px] w-full border border-[#a5adad] bg-[#272822] px-5 font-primary-bold text-[11.5px] text-[#737470] outline-none"
    />

    <FieldLabel
      className="mt-2.5"
      label="Design URL"
      colorClassName="text-[#a3a3a2]"
    />
    <input
      readOnly
      aria-label="Design URL"
      value="https://www.figma.com/file/:"
      className="mt-2 h-[41px] w-full border-2 border-[#929291] bg-[#272822] px-5 font-primary-bold text-[10.5px] text-[#71726e] outline-none"
    />

    <div className="mt-5 flex items-center gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="inline-flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[48px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldLabelProps {
  label: string;
  colorClassName: string;
  className?: string;
}

const FieldLabel = ({
  label,
  colorClassName,
  className = "",
}: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-6", className)}>
    <span
      className={cx(
        "font-primary-bold text-[11.5px] leading-[14px]",
        colorClassName
      )}
    >
      {label}
    </span>
    <FiInfo aria-hidden size={15} className={colorClassName} />
  </div>
);

export default TestCard;

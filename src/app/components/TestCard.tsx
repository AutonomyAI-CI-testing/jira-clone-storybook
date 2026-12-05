import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Standalone render of the "UI magician Agent" settings panel from Figma.
 *
 * Smoke-test component: self-contained, no props, no state. The design is a dark
 * artifact of its own, so it uses the frame's literal palette rather than the
 * app's semantic theme tokens.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-[20px] pb-[62px] pt-[20px] font-primary"
  >
    <div className="flex items-center justify-between">
      <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <FiSettings size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <FiChevronUp size={10} className="text-[#8b9291]" />
      <span className="whitespace-nowrap text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[62px] flex h-[47px] items-center gap-[5px] pl-[24px]">
      <FiChevronUp size={12} className="text-[#b2b2b1]" />
      <h2 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h2>
    </div>

    <Field
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px]"
      inputClassName="h-[36px] border border-[#a5adad] text-[11.5px] placeholder:text-[#737470]"
    />

    <Field
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px]"
      inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const BUTTON_LABELS = ["Awesome", "Prepare"];

const Field = ({
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps) => (
  <div className={cx("flex flex-col gap-[12px]", className)}>
    <div className="flex items-center gap-[20px]">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <FiInfo size={15} className="text-[#a4a4a3]" />
    </div>
    <input
      type="text"
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "w-[211px] bg-[#272822] px-[19px] text-[#e8e8e8]",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  label: string;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}

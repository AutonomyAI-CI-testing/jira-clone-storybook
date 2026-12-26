import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClass = cx(
  "flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded",
  "bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
);

/**
 * Smoke-test component built from the attached Figma frame. It is purely
 * presentational: no props, no state and no behaviour.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "flex w-[254px] flex-col bg-black pb-[62px] pl-5 pr-5 pt-5",
      "font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
    )}
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <FiSettings aria-hidden size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FiChevronUp aria-hidden size={10} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[#b2b2b1]">
      <FiChevronUp aria-hidden size={14} />
      <span>Add New Design</span>
    </div>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-[36px] border border-[#a5adad] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</h2>
  </div>
);

const Field = ({
  className,
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-[6px] text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      <span>{label}</span>
      <FiInfo aria-hidden size={15} />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-[12px] w-full bg-[#272822] px-[19px] font-primary-bold",
        inputClassName
      )}
    />
  </div>
);

interface FieldProps {
  className?: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

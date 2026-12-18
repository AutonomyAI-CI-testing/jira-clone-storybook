import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary-bold text-[11.5px] leading-[13.92px]"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Agent settings"
        className="flex items-center text-[#B5B5B5]"
      >
        <FaCog size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <span aria-hidden="true" className="flex items-center text-[#8B9291]">
        <FaChevronUp size={8} />
      </span>
      <span className="max-w-[185px] truncate text-[#8B9291]">
        From entire frame to a single file
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px]">
      <span aria-hidden="true" className="flex items-center text-[#B2B2B1]">
        <FaChevronUp size={12} />
      </span>
      <span className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      valueClassName="text-[#737470]"
      inputClassName="h-9 border-2 border-[#A5ADAD] bg-[#272822]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      value="https://www.figma.com/file/:"
      valueClassName="text-[#71726E]"
      inputClassName="h-[37px] border-4 border-[#929291] bg-[#272822]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[46px] block text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({
  label,
  value,
  className,
  valueClassName,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <span className="text-[#A4A4A3]">{label}</span>
      <span aria-hidden="true" className="flex items-center text-[#A4A4A3]">
        <FaInfoCircle size={15} />
      </span>
    </div>
    <div className={cx("mt-3 flex items-center px-5", inputClassName)}>
      <span className={cx("truncate", valueClassName)}>{value}</span>
    </div>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
  className: string;
  valueClassName: string;
  inputClassName: string;
}

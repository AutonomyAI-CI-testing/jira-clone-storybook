import cx from "classix";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Smoke-test component built from the "UI magician Agent" Figma frame.
 * Self-contained on purpose: no props, no state, no data.
 */

const FIELD_LABEL_CLASS = "text-[11.5px] font-primary-light text-[#A4A4A3]";

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-primary-bold text-[#B5B5B5]">
          UI magician Agent
        </span>
        <FaCog aria-hidden size={16} className="text-[#B5B5B5]" />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <FaChevronUp aria-hidden size={10} className="text-[#8B9291]" />
        <span className="truncate text-[11.5px] font-primary-light text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <FaChevronUp aria-hidden size={12} className="text-[#B2B2B1]" />
        <span className="text-xs font-primary-bold text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        labelRowClassName="mt-7"
        inputClassName="mt-2.5 h-9 border border-[#A5ADAD] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      <Field
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        labelRowClassName="mt-3"
        inputClassName="mt-2 h-[37px] border-2 border-[#929291] text-[10.5px] text-[#71726E] placeholder:text-[#71726E]"
      />

      <div className="mt-5 flex gap-4">
        {BUTTON_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] font-primary-bold text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <span className="mt-12 text-xs font-primary-bold text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const Field = ({
  label,
  placeholder,
  labelRowClassName,
  inputClassName,
}: FieldProps): JSX.Element => (
  <>
    <div className={cx("flex items-center justify-between", labelRowClassName)}>
      <span className={FIELD_LABEL_CLASS}>{label}</span>
      <FaInfoCircle aria-hidden size={15} className="text-[#8A8A88]" />
    </div>
    <input
      aria-label={label}
      placeholder={placeholder}
      className={cx("w-full bg-[#272822] px-4 font-primary-light", inputClassName)}
    />
  </>
);

interface FieldProps {
  label: string;
  placeholder: string;
  labelRowClassName: string;
  inputClassName: string;
}

import cx from "classix";
import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

// Labels of the two actions the frame shows side by side.
const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1e1e1e] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px]">UI magician Agent</span>
      <RiSettings3Line aria-hidden size={16} />
    </div>

    <div className="mt-3 flex items-center gap-2 text-[11.5px] text-[#8b9291]">
      <RiArrowUpSLine aria-hidden size={12} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-20 flex items-center gap-2 font-primary-bold text-[13.5px] text-[#b2b2b1]">
      <RiArrowUpSLine aria-hidden size={14} />
      <span>Add New Design</span>
    </div>

    <div className="mt-9 flex flex-col gap-3">
      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="border border-[#a5adad] text-[11.5px] placeholder:text-[#737470]"
      />
      <Field
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-6 flex justify-center gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="w-[85px] rounded bg-[#843a17] py-2 text-[11.5px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <span className="mt-12 font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => (
  <label className="block">
    <span className="flex items-center gap-2 text-[11.5px] text-[#a4a4a3]">
      {label}
      <RiInformationLine aria-hidden size={14} />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-2 h-[36px] w-full bg-[#272822] px-3 text-[#b5b5b5]",
        inputClassName
      )}
    />
  </label>
);

interface FieldProps {
  label: string;
  placeholder: string;
  inputClassName: string;
}

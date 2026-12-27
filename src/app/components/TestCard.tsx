import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const buttonClass = cx(
  "h-[37px] w-[85px] rounded bg-[#843a17]",
  "font-primary-bold text-2xs text-[#8c8078]"
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#000000] px-5 pb-8 pt-5"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Open settings"
        className="rounded text-[#b5b5b5]"
      >
        <IoSettingsOutline size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUp size={10} aria-hidden className="shrink-0 text-[#8b9291]" />
      <span className="truncate font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-1">
      <IoChevronUp size={13} aria-hidden className="shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      borderClass="border border-[#a5adad]"
    />

    <Field
      className="mt-3"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      borderClass="border-2 border-[#929291]"
    />

    <div className="mt-[22px] flex gap-4 pl-6">
      <button type="button" className={buttonClass}>
        Awesome
      </button>
      <button type="button" className={buttonClass}>
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({
  label,
  placeholder,
  borderClass,
  className,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-3">
      <span className="font-primary-bold text-2xs text-[#a4a4a3]">
        {label}
      </span>
      <IoInformationCircleOutline
        size={15}
        aria-hidden
        className="shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full bg-[#272822] px-5 font-primary-bold text-2xs text-[#737470]",
        "placeholder:text-[#737470]",
        borderClass
      )}
    />
  </div>
);

interface FieldProps {
  label: string;
  placeholder: string;
  borderClass: string;
  className: string;
}

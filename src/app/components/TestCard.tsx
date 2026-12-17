import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" frame from the attached Figma
 * design. It is a smoke test for the design-to-preview path: no props, no state
 * and no interaction, and the frame's own colours and sizes are written as
 * literal values because none of them exist in the repo's token set.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-16 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden className="shrink-0 text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FiChevronUp aria-hidden className="shrink-0 text-[#8b9291]" size={10} />
      <span className="truncate font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[76px] flex items-center gap-[5px]">
      <FiChevronUp aria-hidden className="shrink-0 text-[#b2b2b1]" size={13} />
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-[36px] border border-[#a5adad] px-4"
      valueClassName="text-[11.5px] text-[#737470]"
    />

    <Field
      className="mt-3"
      label="Design URL"
      value="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-2 border-[#929291] px-5"
      valueClassName="text-[10.5px] text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <TestCardButton>Awesome</TestCardButton>
      <TestCardButton>Prepare</TestCardButton>
    </div>

    <span className="mt-12 font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({
  className,
  label,
  value,
  inputClassName,
  valueClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
        {label}
      </span>
      <FiInfo aria-hidden className="shrink-0 text-[#a4a4a3]" size={15} />
    </div>
    <input
      readOnly
      aria-label={label}
      value={value}
      className={cx(
        "mt-3 w-[211px] bg-[#272822] font-primary-bold",
        inputClassName,
        valueClassName
      )}
    />
  </div>
);

const TestCardButton = ({
  children,
}: {
  children: string;
}): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
  >
    {children}
  </button>
);

interface FieldProps {
  className?: string;
  label: string;
  value: string;
  inputClassName?: string;
  valueClassName?: string;
}

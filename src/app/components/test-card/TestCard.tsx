import { useId } from "react";
import cx from "classix";
import { IoSettingsOutline } from "react-icons/io5";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma smoke-test frame.
 *
 * Self-contained on purpose: no props, no state and no handlers — the two fields and the two
 * buttons are visuals only. Colours are the design's own dark palette rather than the app's
 * semantic tokens, because the panel does not belong to the Jira-clone theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] overflow-auto bg-black px-5 pb-[62px] pt-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between pr-[4px]">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Open settings"
        className="flex cursor-pointer items-center justify-center text-[#b5b5b5]"
      >
        <IoSettingsOutline aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[#8b9291]">
      <Chevron className="h-[5px] w-[8px]" />
      <span className="font-primary-bold text-[11.5px] leading-[14px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px] text-[#b2b2b1]">
      <Chevron className="h-[8px] w-[12px]" />
      <span className="font-primary-bold text-[13.5px] leading-[16px]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px]">
      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-[36px] border border-[#a5adad] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <Field
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[23px] flex gap-[17px] pl-[24px]">
      <ActionButton>Awesome</ActionButton>
      <ActionButton>Prepare</ActionButton>
    </div>

    <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => {
  const inputId = useId();

  return (
    <div>
      <div className="flex items-center gap-[6px]">
        <label
          htmlFor={inputId}
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          {label}
        </label>
        <InfoIcon />
      </div>
      <input
        id={inputId}
        type="text"
        placeholder={placeholder}
        className={cx(
          "mt-3 w-full bg-[#272822] pl-[19px] font-primary-bold",
          inputClassName
        )}
      />
    </div>
  );
};

const ActionButton = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
  >
    {children}
  </button>
);

const Chevron = ({ className }: { className: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cx("shrink-0", className)}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7v4.2" strokeLinecap="round" />
    <circle cx="8" cy="4.6" r="0.7" fill="currentColor" stroke="none" />
  </svg>
);

interface FieldProps {
  label: string;
  placeholder: string;
  inputClassName: string;
}

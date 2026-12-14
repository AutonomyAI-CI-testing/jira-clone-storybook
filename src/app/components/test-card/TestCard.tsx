import type { ReactNode } from "react";
import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" panel from the design frame.
 * Self-contained: no props, no state, nothing wired up. The two fields are
 * read-only and the two buttons do nothing — this renders the frame's look only.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pb-5 pt-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="shrink-0 text-[#b5b5b5]" />
    </div>

    <CollapsibleLabel className="mt-[18px] text-[#8b9291]">
      <span className="truncate">From entire frame to a singl...</span>
    </CollapsibleLabel>

    <CollapsibleLabel
      className="mt-[77px] text-[#b2b2b1]"
      textClassName="font-primary-bold text-[13.5px] leading-[16.34px]"
    >
      Add New Design
    </CollapsibleLabel>

    <Field
      className="mt-[28px]"
      label="Personal Access Token"
      labelClassName="text-[#a4a4a3]"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      placeholderClassName="placeholder:text-[11.5px] placeholder:leading-[13.92px] placeholder:text-[#737470]"
      fieldClassName="border border-[#a5adad]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      labelClassName="text-[#a3a3a2]"
      placeholder="https://www.figma.com/file/:"
      placeholderClassName="placeholder:text-[10.5px] placeholder:leading-[12.71px] placeholder:text-[#71726e]"
      fieldClassName="border-2 border-[#929291]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <ActionButton>Awesome</ActionButton>
      <ActionButton>Prepare</ActionButton>
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const CollapsibleLabel = ({
  className,
  textClassName,
  children,
}: CollapsibleLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <FiChevronUp aria-hidden size={12} className="shrink-0" />
    <span
      className={cx(
        "font-primary text-[11.5px] leading-[13.92px]",
        textClassName
      )}
    >
      {children}
    </span>
  </div>
);

const Field = ({
  className,
  label,
  labelClassName,
  placeholder,
  placeholderClassName,
  fieldClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <span
        className={cx(
          "font-primary text-[11.5px] leading-[13.92px]",
          labelClassName
        )}
      >
        {label}
      </span>
      <FiInfo aria-hidden size={15} className="shrink-0 text-[#a4a4a3]" />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-3 h-[36px] w-[211px] bg-[#272822] pl-[19px] font-primary",
        placeholderClassName,
        fieldClassName
      )}
    />
  </div>
);

const ActionButton = ({ children }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {children}
  </button>
);

interface CollapsibleLabelProps {
  className?: string;
  textClassName?: string;
  children: ReactNode;
}

interface ActionButtonProps {
  children: string;
}

interface FieldProps {
  className?: string;
  label: string;
  labelClassName: string;
  placeholder: string;
  placeholderClassName: string;
  fieldClassName: string;
}

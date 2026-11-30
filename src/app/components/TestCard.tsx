import cx from "classix";
import { HiChevronUp, HiCog, HiInformationCircle } from "react-icons/hi";

/**
 * Static replica of the "UI magician Agent" panel from the Figma frame.
 * Self-contained and display-only: no props, no state, no data.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black p-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-4 text-[var(--DarkNeutral900)]">
        UI magician Agent
      </span>
      <HiCog size={16} className="shrink-0 text-[var(--DarkNeutral900)]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <HiChevronUp
        size={10}
        className="shrink-0 text-[var(--DarkNeutral700)]"
      />
      <span className="font-primary text-[11.5px] leading-[14px] text-[var(--DarkNeutral700)]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
      <HiChevronUp
        size={12}
        className="shrink-0 text-[var(--DarkNeutral900)]"
      />
      <span className="font-primary-bold text-[13.5px] leading-4 text-[var(--DarkNeutral900)]">
        Add New Design
      </span>
    </div>

    <FieldLabel label="Personal Access Token" />
    <DisplayField value="figd_xxxxxxxxxxxxxxxxxx" className="mt-[12px]" />
    <FieldLabel label="Design URL" className="mt-[11px]" />
    <DisplayField
      value="https://www.figma.com/file/:"
      variant="emphasis"
      className="mt-[11px]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <TestCardButton>Awesome</TestCardButton>
      <TestCardButton>Prepare</TestCardButton>
    </div>

    <p className="mt-[47px] font-primary-bold text-[13.5px] leading-4 text-[var(--DarkNeutral900)]">
      Recent Breakdowns
    </p>
  </div>
);

const FieldLabel = ({ label, className = "" }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-[4px]", className)}>
    <span className="font-primary text-[11.5px] leading-[14px] text-[var(--DarkNeutral800)]">
      {label}
    </span>
    <HiInformationCircle
      size={15}
      className="shrink-0 text-[var(--DarkNeutral800)]"
    />
  </div>
);

interface FieldLabelProps {
  label: string;
  className?: string;
}

const DisplayField = ({
  value,
  variant = "default",
  className = "",
}: DisplayFieldProps): JSX.Element => (
  <div
    className={cx(
      "flex w-full items-center rounded bg-[var(--DarkNeutral200)] px-[18px]",
      variant === "emphasis"
        ? "h-[37px] border-2 border-[var(--Neutral500)]"
        : "h-9 border border-[var(--DarkNeutral800)]",
      className
    )}
  >
    <span className="truncate font-primary text-[11.5px] leading-[14px] text-[var(--DarkNeutral600)]">
      {value}
    </span>
  </div>
);

interface DisplayFieldProps {
  value: string;
  variant?: "default" | "emphasis";
  className?: string;
}

const TestCardButton = ({
  children,
}: TestCardButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[var(--Orange800)] font-primary text-[11.5px] leading-[14px] text-[var(--DarkNeutral700)]"
  >
    {children}
  </button>
);

interface TestCardButtonProps {
  children: string;
}

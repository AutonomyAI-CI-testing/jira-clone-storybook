import cx from "classix";
import { HiChevronUp, HiInformationCircle } from "react-icons/hi";
import { IoSettingsOutline } from "react-icons/io5";

const actionButtonClassName =
  "h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-[var(--Neutral600)]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 font-primary-bold"
  >
    <div className="flex h-4 items-center justify-between">
      <h2 className="text-xs text-[var(--Neutral400)]">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Open settings"
        className="flex items-center text-[var(--Neutral400)]"
      >
        <IoSettingsOutline size={16} aria-hidden />
      </button>
    </div>

    <div className="mt-[18px] flex h-4 items-center gap-2 pl-[3px]">
      <HiChevronUp
        size={10}
        aria-hidden
        className="shrink-0 text-[var(--Neutral500)]"
      />
      <p className="truncate text-2xs text-[var(--Neutral500)]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[75px] flex h-4 items-center gap-1.5">
      <HiChevronUp
        size={14}
        aria-hidden
        className="shrink-0 text-[var(--Neutral400)]"
      />
      <h3 className="text-xs text-[var(--Neutral400)]">Add New Design</h3>
    </div>

    <FieldLabel htmlFor="testElem-token" className="mt-[28px]">
      Personal Access Token
    </FieldLabel>
    <TestField
      id="testElem-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[10px] h-[39px] border border-[var(--DarkNeutral800)]"
    />

    <FieldLabel htmlFor="testElem-url" className="mt-[10px]">
      Design URL
    </FieldLabel>
    <TestField
      id="testElem-url"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] border-2 border-[var(--DarkNeutral700)]"
    />

    <div className="mt-[23px] flex gap-4 pl-6">
      <button type="button" className={actionButtonClassName}>
        Awesome
      </button>
      <button type="button" className={actionButtonClassName}>
        Prepare
      </button>
    </div>

    <h3 className="mt-[46px] flex h-4 items-center text-xs text-[var(--Neutral400)]">
      Recent Breakdowns
    </h3>
  </div>
);

const FieldLabel = ({
  htmlFor,
  className,
  children,
}: FieldLabelProps): JSX.Element => (
  <div className={cx("flex h-[14px] items-center gap-4", className)}>
    <label htmlFor={htmlFor} className="text-2xs text-[var(--Neutral400)]">
      {children}
    </label>
    <HiInformationCircle
      size={14}
      aria-hidden
      className="shrink-0 text-[var(--Neutral400)]"
    />
  </div>
);

const TestField = ({
  id,
  placeholder,
  className,
}: TestFieldProps): JSX.Element => (
  <input
    id={id}
    readOnly
    placeholder={placeholder}
    className={cx(
      "w-full bg-[var(--DarkNeutral250)] px-[19px] font-primary-bold text-2xs text-[var(--Neutral700)] placeholder:text-[var(--Neutral700)]",
      className
    )}
  />
);

interface FieldLabelProps {
  htmlFor: string;
  className?: string;
  children: string;
}

interface TestFieldProps {
  id: string;
  placeholder: string;
  className?: string;
}

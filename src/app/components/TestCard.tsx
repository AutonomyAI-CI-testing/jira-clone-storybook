import { ReactNode } from "react";
import cx from "classix";
import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";
import { Tooltip } from "@app/components/tooltip/tooltip";

/**
 * Smoke-test card built from the "UI magician Agent" Figma frame.
 *
 * Self-contained on purpose: no props, no state, and nothing wired up behind
 * the inputs and buttons. It is not used by any screen yet.
 *
 * The frame is a dark mock with no counterpart in the semantic token set, so
 * the colours below are the repo's own dark ramp variables taken at their
 * nearest points (declared in src/app/styles/app.css), not new values.
 */

const ACTION_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral0)] p-5 font-primary text-[var(--DarkNeutral800)]"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs font-primary-bold">UI magician Agent</span>
      <IconButton label="Open settings" icon={<HiOutlineCog size={16} />} />
    </div>

    <div className="mt-3 flex items-center gap-2 text-[var(--DarkNeutral600)]">
      <HiChevronUp size={12} className="shrink-0" />
      <span className="truncate text-2xs font-primary-bold">
        From entire frame to a singl...
      </span>
    </div>

    <SectionHeading className="mt-20">Add New Design</SectionHeading>

    <Field
      className="mt-5"
      id="personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <Field
      className="mt-5"
      id="design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      thickBorder
    />

    <div className="mt-6 flex gap-3">
      {ACTION_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] text-2xs font-primary-bold text-[var(--DarkNeutral600)]"
        >
          {label}
        </button>
      ))}
    </div>

    <SectionHeading className="mt-12">Recent Breakdowns</SectionHeading>
  </div>
);

interface SectionHeadingProps {
  className?: string;
  children: ReactNode;
}

const SectionHeading = ({
  className = "",
  children,
}: SectionHeadingProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <HiChevronUp size={12} className="shrink-0" />
    <span className="text-xs font-primary-bold">{children}</span>
  </div>
);

interface FieldProps {
  className?: string;
  id: string;
  label: string;
  placeholder: string;
  /** The frame draws the second field with a heavier stroke. */
  thickBorder?: boolean;
}

const Field = ({
  className = "",
  id,
  label,
  placeholder,
  thickBorder = false,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col gap-2", className)}>
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="text-2xs font-primary-bold text-[var(--DarkNeutral700)]"
      >
        {label}
      </label>
      <IconButton
        label={`About ${label}`}
        icon={<HiOutlineInformationCircle size={15} />}
      />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "h-9 w-full bg-[var(--DarkNeutral200)] px-3 text-2xs text-[var(--DarkNeutral500)] placeholder:text-[var(--DarkNeutral500)]",
        thickBorder
          ? "border-2 border-[var(--DarkNeutral600)]"
          : "border border-[var(--DarkNeutral700)]"
      )}
    />
  </div>
);

interface IconButtonProps {
  label: string;
  icon: JSX.Element;
}

const IconButton = ({ label, icon }: IconButtonProps): JSX.Element => (
  <Tooltip title={label}>
    <button
      type="button"
      aria-label={label}
      className="flex shrink-0 items-center justify-center rounded text-[var(--DarkNeutral700)]"
    >
      {icon}
    </button>
  </Tooltip>
);

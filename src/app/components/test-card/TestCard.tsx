import cx from "classix";

/**
 * Smoke-test component reproduced from a single Figma frame ("UI magician Agent").
 * Self-contained by design: no props, no state, no behaviour behind the fields or
 * the buttons. Values are approximations of the frame, not the app's design tokens,
 * because the frame's palette has no counterpart in them.
 */

const FIELD_CLASS = "flex w-[211px] items-center bg-[#272822] font-semibold";

const BUTTON_CLASS =
  "flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[14px] font-semibold text-[#8c8078] hover:bg-[#6e3013] active:bg-[#5a2610]";

interface FieldLabelProps {
  children: React.ReactNode;
  className?: string;
}

function FieldLabel({ children, className }: FieldLabelProps) {
  return (
    <div className={cx("flex items-center gap-2 px-5", className)}>
      <span className="text-[11.5px] leading-[14px] font-semibold text-[#a4a4a3]">
        {children}
      </span>
      <InfoCircleIcon />
    </div>
  );
}

interface FieldProps {
  children: React.ReactNode;
  className?: string;
}

function Field({ children, className }: FieldProps) {
  return (
    <div className={cx(FIELD_CLASS, className)}>{children}</div>
  );
}

function SettingsGearIcon() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="7" cy="8" r="3.2" />
      <path d="M7 1.1v2M7 12.9v2M1.9 4.1l1.7 1.7M10.4 10.2l1.7 1.7M1.9 11.9l1.7-1.7M10.4 5.8l1.7-1.7M1.1 8h2M10.9 8h2" />
    </svg>
  );
}

function ChevronUpSmallIcon() {
  return (
    <svg
      width="8"
      height="5"
      viewBox="0 0 8 5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 4 4 1l3 3" />
    </svg>
  );
}

function ChevronUpMediumIcon() {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 6.5 6 1.5l5 5" />
    </svg>
  );
}

function InfoCircleIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="7.5" r="6.5" />
      <path d="M7.5 7v3.6" strokeLinecap="round" />
      <circle cx="7.5" cy="4.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] font-['Inter',sans-serif]"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="text-[13.5px] leading-[16px] font-semibold text-[#b5b5b5]">
          UI magician Agent
        </span>
        <span className="mr-1 text-[#b5b5b5]">
          <SettingsGearIcon />
        </span>
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-2 px-5">
        <span className="ml-[3px] shrink-0 text-[#c7c7c7]">
          <ChevronUpSmallIcon />
        </span>
        <span className="min-w-0 truncate text-[11.5px] leading-[14px] font-semibold text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design section header */}
      <div className="mt-[62px] flex h-[47px] items-center gap-[5px] px-5">
        <span className="ml-[6px] shrink-0 text-[#c7c7c7]">
          <ChevronUpMediumIcon />
        </span>
        <span className="text-[13.5px] leading-[16px] font-semibold text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <FieldLabel className="mt-3">Personal Access Token</FieldLabel>
      <div className="mt-3 px-5">
        <Field className="h-9 border border-[#a5adad] px-[19px] text-[11.5px] leading-[14px] text-[#737470]">
          <span className="min-w-0 truncate">figd_xxxxxxxxxxxxxxxxxx</span>
        </Field>
      </div>

      {/* Design URL */}
      <FieldLabel className="mt-[11px]">Design URL</FieldLabel>
      <div className="mt-[11px] px-5">
        <Field className="h-[37px] border-2 border-[#929291] px-[18px] text-[10.5px] leading-[13px] text-[#71726e]">
          <span className="min-w-0 truncate">https://www.figma.com/file/</span>
        </Field>
      </div>

      {/* Actions */}
      <div className="mt-[22px] flex justify-end gap-[17px] pl-5 pr-[23px]">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[47px] px-5 text-[13.5px] leading-[16px] font-semibold text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
}

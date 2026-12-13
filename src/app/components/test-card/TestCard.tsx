import cx from "classix";

/**
 * A static reproduction of the "UI magician Agent" settings panel in the
 * referenced Figma frame. It is a smoke test of the design-to-component path,
 * not an app surface: it takes no props, holds no state and is not routed
 * anywhere.
 *
 * Values are the frame's own, read from its style guide, and are deliberately
 * literals rather than the app's semantic colour tokens — this dark panel with
 * brown-orange buttons is not part of the app's vocabulary.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-black px-5 pt-5 font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <GearIcon className="h-4 w-4 shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <ChevronIcon className="h-2 w-3 shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-2 text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <ChevronIcon className="h-2 w-3 shrink-0" />
      <span>Add New Design</span>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="h-9 border border-[#a5adad]"
      placeholderClassName="placeholder:text-[11.5px] placeholder:text-[#737470]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      inputClassName="h-[37px] border-2 border-[#929291]"
      placeholderClassName="placeholder:text-[10.5px] placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex gap-[17px]">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <p className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

/** A labelled panel field. The values are the frame's, so the field reads as a
 * filled-in control without being one: the input is read-only. */
const Field = ({
  label,
  placeholder,
  className = "",
  inputClassName = "",
  placeholderClassName = "",
}: FieldProps) => (
  <label className={cx("flex flex-col gap-3", className)}>
    <span className="flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      {label}
      <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#d5d5d5]" />
    </span>
    <input
      readOnly
      placeholder={placeholder}
      className={cx(
        "w-full bg-[#272822] px-3 text-[11.5px] leading-[13.92px] text-[#a4a4a3] outline-none",
        inputClassName,
        placeholderClassName
      )}
    />
  </label>
);

/** One of the panel's two action buttons. It is inert by design: the frame is a
 * still, and this card only reproduces it. */
const PanelButton = ({ children }: { children: string }) => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-[10px] text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {children}
  </button>
);

const GearIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.6v2.4M12 19v2.4M21.4 12H19M5 12H2.6M18.6 5.4 16.9 7.1M7.1 16.9 5.4 18.6M18.6 18.6 16.9 16.9M7.1 7.1 5.4 5.4" />
  </svg>
);

const ChevronIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    className={className}
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.4" />
    <path d="M8 7.3v4.1" strokeLinecap="round" />
    <circle cx="8" cy="4.8" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

interface FieldProps {
  label: string;
  placeholder: string;
  className?: string;
  /** Border and height classes, which differ between the two fields. */
  inputClassName?: string;
  /** Placeholder classes, including the `placeholder:` variant prefix. */
  placeholderClassName?: string;
}

interface IconProps {
  className?: string;
}

import cx from "classix";

/**
 * A static, prop-less reproduction of the "UI magician Agent" panel in the
 * attached Figma frame. It is a smoke test, not a product screen: nothing here
 * is wired to anything — the fields are read-only and the buttons are disabled.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="relative flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-[20px] pt-[20px] font-['Inter',sans-serif] font-semibold"
  >
    <div className="absolute inset-x-0 top-0 h-[9px] bg-black/25" />

    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <SettingsIcon className="h-[16px] w-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <ChevronUpIcon className="h-[5px] w-[8px] text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <ChevronUpIcon className="h-[8px] w-[12px] text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      borderWidth={1}
      className="mt-[28px]"
    />

    <Field
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      borderWidth={2}
      className="mt-[10px]"
    />

    <div className="mt-[18px] flex gap-[15px] pl-[23px]">
      <FrameButton>Awesome</FrameButton>
      <FrameButton>Prepare</FrameButton>
    </div>

    <span className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** The frame draws the URL field with a thicker border than the token one. */
  borderWidth: 1 | 2;
  /** Top margin, so each field lands where the frame puts it. */
  className: string;
}

const Field = ({
  id,
  label,
  placeholder,
  borderWidth,
  className,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-[8px]">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <InfoIcon className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </div>
    <input
      id={id}
      type="text"
      readOnly
      placeholder={placeholder}
      className={cx(
        "mt-[10px] w-[214px] bg-[#272822] px-[19px] text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470]",
        borderWidth === 2
          ? "h-[41px] border-2 border-[#929291]"
          : "h-[39px] border border-[#a5adad]"
      )}
    />
  </div>
);

const FrameButton = ({ children }: { children: string }): JSX.Element => (
  <button
    type="button"
    disabled
    className="h-[40px] w-[87px] rounded-[4px] bg-[#843a17] text-[11.5px] font-semibold text-[#8c8078] disabled:cursor-not-allowed"
  >
    {children}
  </button>
);

interface IconProps {
  className: string;
}

const GEAR_TEETH = [0, 45, 90, 135, 180, 225, 270, 315];

const SettingsIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="7" />
    <circle cx="12" cy="12" r="3" />
    {GEAR_TEETH.map((angle) => (
      <line
        key={angle}
        x1="12"
        y1="3.5"
        x2="12"
        y2="5.5"
        transform={`rotate(${angle} 12 12)`}
      />
    ))}
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

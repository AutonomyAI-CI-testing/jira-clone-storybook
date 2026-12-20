/**
 * TestCard
 *
 * A static, self-contained stand-in for the "UI magician Agent" Figma frame
 * (Test Page - Simple, node 2:2): a dark panel for adding a new Figma design.
 *
 * Values are approximated from the frame's exported style guide — a 254x508
 * panel on #1C1D17, rust #843A17 buttons, and text at 13.5 / 11.5 / 10.5px.
 * The frame is a fixed dark mock rather than a themed surface of the app, so
 * its literals are used directly instead of the semantic theme tokens.
 *
 * Takes no props, holds no state and fetches nothing.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    {/* Header */}
    <div className="flex items-start justify-between gap-2">
      <h2 className="font-primary-bold text-[13.5px] leading-[16.34px]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Agent settings"
        className="shrink-0 text-[#b5b5b5] hover:text-white active:text-[#8b9291]"
      >
        <GearIcon />
      </button>
    </div>

    {/* Collapsed section summary */}
    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <p className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </p>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-[5px]">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px] space-y-[11px]">
      <Field
        id="personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-9 border border-[#A5ADAD] placeholder:text-[11.5px] placeholder:text-[#737470]"
      />
      <Field
        id="design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-[22px] flex gap-[17px] pl-6">
      {["Awesome", "Prepare"].map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078] hover:bg-[#9C4520] active:bg-[#6F3013]"
        >
          {label}
        </button>
      ))}
    </div>

    {/* Recent Breakdowns */}
    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({ id, label, placeholder, inputClassName }: FieldProps) => (
  <div>
    <div className="flex items-center gap-[6px]">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      id={id}
      name={id}
      type="text"
      placeholder={placeholder}
      className={`mt-3 w-[211px] bg-[#272822] px-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3] ${inputClassName}`}
    />
  </div>
);

const GearIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? "h-4 w-[14px]"}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.1"
    className={className ?? "h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"}
  >
    <circle cx="8" cy="8" r="6.5" />
    <path d="M8 7.3v4.1" strokeLinecap="round" />
    <circle cx="8" cy="4.9" r="0.7" fill="currentColor" stroke="none" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className ?? "h-[5px] w-2"}
  >
    <path d="M1 7 6 1.5 11 7" />
  </svg>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

interface IconProps {
  className?: string;
}

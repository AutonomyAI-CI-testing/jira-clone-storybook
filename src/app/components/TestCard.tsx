/**
 * Smoke-test card reproducing the "UI magician Agent" panel from the attached Figma frame.
 *
 * Self-contained by design: no props, no state, no data. Colours and type sizes are the literal
 * values from the frame's extracted style guide, which describes a warm dark panel the repo's
 * light Atlassian token set has no equivalent for.
 */

interface FieldRowProps {
  label: string;
  value: string;
  /** Extra classes for the field box — carries the frame's per-field border colour. */
  inputClassName: string;
  /** Extra classes for the value text — carries the frame's per-field type size and colour. */
  valueClassName: string;
  className?: string;
}

const ChevronUp = ({ className }: { className?: string }): JSX.Element => (
  <svg
    viewBox="0 0 8 5"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 4L4 1L7 4" />
  </svg>
);

const InfoCircle = ({ className }: { className?: string }): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    aria-hidden="true"
    className={className}
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7.2V11.5" strokeLinecap="round" />
    <circle cx="8" cy="4.8" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

const SettingsGear = ({ className }: { className?: string }): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6M18.7 18.7l-1.6-1.6M6.9 6.9L5.3 5.3" />
  </svg>
);

const FieldRow = ({
  label,
  value,
  inputClassName,
  valueClassName,
  className = "",
}: FieldRowProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <span className="font-primary text-[11.5px] text-[#a4a4a3]">{label}</span>
      <InfoCircle className="h-[15px] w-[15px] text-[#b5b5b5]" />
    </div>
    <div
      className={`mt-3 flex h-9 items-center border-2 bg-[#272822] px-[19px] ${inputClassName}`}
    >
      <span className={`truncate ${valueClassName}`}>{value}</span>
    </div>
  </div>
);

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-16 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <SettingsGear className="h-4 w-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUp className="h-[5px] w-2 shrink-0 text-[#b5b5b5]" />
      <span className="truncate text-[11.5px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <ChevronUp className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <FieldRow
      className="mt-[28px]"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="border-[#a5adad]"
      valueClassName="text-[11.5px] text-[#737470]"
    />

    <FieldRow
      className="mt-[11px]"
      label="Design URL"
      value="https://www.figma.com/file/:"
      inputClassName="border-[#929291]"
      valueClassName="text-[10.5px] text-[#71726e]"
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="w-[85px] rounded bg-[#843A17] px-2.5 py-2.5 font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <p className="mt-[46px] font-primary-bold text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

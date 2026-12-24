import cx from "classix";

/**
 * Static reproduction of the "UI magician Agent / Add New Design" panel from the
 * Figma smoke-test frame. Self-contained: no props, no state, no data.
 *
 * Colours and sizes are literal values read from the frame's style guide, because
 * the panel is a dark surface the app's semantic token themes do not describe.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1c1d17] px-5 pb-12 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon className="h-4 w-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUpIcon className="h-[5px] w-2 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[72px] flex items-center gap-2">
      <ChevronUpIcon className="h-2 w-3 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-7 flex flex-col gap-[10px]">
      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-9 border border-[#a5adad] placeholder:text-[11.5px] placeholder:text-[#737470]"
      />
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] placeholder:text-[10.5px] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-7 flex justify-center gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <p className="mt-12 text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const BUTTON_LABELS = ["Awesome", "Prepare"];

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

const Field = ({ id, label, placeholder, inputClassName }: FieldProps) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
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
      placeholder={placeholder}
      className={cx(
        "w-full bg-[#272822] text-[11.5px] leading-[14px] text-[#b5b5b5] outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-border-brand",
        inputClassName
      )}
    />
  </div>
);

const ICON_PROPS = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const GearIcon = ({ className }: { className: string }) => (
  <svg {...ICON_PROPS} className={className}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = ({ className }: { className: string }) => (
  <svg {...ICON_PROPS} className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ChevronUpIcon = ({ className }: { className: string }) => (
  <svg {...ICON_PROPS} className={className}>
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

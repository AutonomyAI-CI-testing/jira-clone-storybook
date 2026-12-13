import cx from "classix";

/**
 * Smoke-test card: a static reproduction of the attached Figma frame.
 *
 * Colours, sizes and spacing are literal values read off that frame's style
 * guide rather than this repo's semantic tokens — the frame is an unrelated
 * dark UI, so the app themes would paint the wrong thing here.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-[Inter,sans-serif] font-semibold"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <GearIcon className="h-4 w-[14px] text-[#B5B5B5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpIcon className="h-[5px] w-2 text-[#8B9291]" />
      <span className="text-[11.5px] leading-[14px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-[5px]">
      <ChevronUpIcon className="h-2 w-3 text-[#B2B2B1]" />
      <span className="text-[13.5px] leading-[16px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <FieldLabel htmlFor="test-card-token" className="mt-[28px] text-[#A4A4A3]">
      Personal Access Token
    </FieldLabel>
    <Field
      id="test-card-token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="h-9 border-[#A5ADAD] px-[17px] text-[11.5px] leading-[14px]"
    />

    <FieldLabel htmlFor="test-card-url" className="mt-[11px] text-[#A3A3A2]">
      Design URL
    </FieldLabel>
    <Field
      id="test-card-url"
      placeholder="https://www.figma.com/file/:"
      className="h-[37px] border-[#929291] px-[18px] text-[10.5px] leading-[13px]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <h2 className="mt-[47px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
      Recent Breakdowns
    </h2>
  </div>
);

interface FieldProps {
  id: string;
  placeholder: string;
  className: string;
}

const Field = ({ id, placeholder, className }: FieldProps) => (
  <input
    id={id}
    type="text"
    placeholder={placeholder}
    className={cx(
      "mt-3 w-[211px] border-2 bg-[#272822] text-[#737470] placeholder:text-[#737470]",
      className
    )}
  />
);

interface FieldLabelProps {
  htmlFor: string;
  className: string;
  children: string;
}

const FieldLabel = ({ htmlFor, className, children }: FieldLabelProps) => (
  <div className={cx("flex items-center gap-[10px]", className)}>
    <label htmlFor={htmlFor} className="text-[11.5px] leading-[14px]">
      {children}
    </label>
    <InfoIcon className="h-[15px] w-[15px]" />
  </div>
);

const CardButton = ({ children }: { children: string }) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] text-[#8C8078]"
  >
    {children}
  </button>
);

interface IconProps {
  className: string;
}

const GearIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

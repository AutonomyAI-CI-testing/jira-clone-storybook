/**
 * TestCard reproduces the "UI magician Agent" panel from the attached Figma frame
 * (254 x 508). It is a standalone smoke-test component: no props, no state, and it
 * is not wired into any route.
 *
 * The colours are the frame's literal values rather than this repo's semantic
 * tokens, because the card reproduces an external design rather than a product
 * surface. Layout is Tailwind classes.
 */
export default function TestCard(): JSX.Element {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-semibold [font-family:Inter,sans-serif]"
    >
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon className="h-4 w-4 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUpIcon className="h-[5px] w-2 text-[#8b9291]" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUpIcon className="h-2 w-3 text-[#b2b2b1]" />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <PanelField
        className="mt-[28px]"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <PanelField
        className="mt-[13px]"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        emphasised
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        <PanelButton>Awesome</PanelButton>
        <PanelButton>Prepare</PanelButton>
      </div>

      <span className="mt-[48px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
}

interface PanelFieldProps {
  /** Spacing class that positions the whole label + field group. */
  className: string;
  label: string;
  placeholder: string;
  /** The Design URL field carries the heavier 2px border in the frame. */
  emphasised?: boolean;
}

function PanelField({
  className,
  label,
  placeholder,
  emphasised = false,
}: PanelFieldProps): JSX.Element {
  return (
    <div className={className}>
      <div className="flex items-center gap-5">
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          {label}
        </span>
        <InfoIcon className="h-[15px] w-[15px] text-[#a4a4a3]" />
      </div>
      <input
        type="text"
        readOnly
        aria-label={label}
        placeholder={placeholder}
        className={`mt-[10px] h-9 w-full bg-[#272822] px-[19px] text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470] ${
          emphasised ? "border-2 border-[#929291]" : "border border-[#a5adad]"
        }`}
      />
    </div>
  );
}

interface PanelButtonProps {
  children: string;
}

function PanelButton({ children }: PanelButtonProps): JSX.Element {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
    >
      {children}
    </button>
  );
}

interface IconProps {
  className: string;
}

function ChevronUpIcon({ className }: IconProps): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 12 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 7 6 1l5 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon({ className }: IconProps): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1" />
      <path
        d="M7.5 6.8v4"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="4.6" r="0.9" fill="currentColor" />
    </svg>
  );
}

function GearIcon({ className }: IconProps): JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

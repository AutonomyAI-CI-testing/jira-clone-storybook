/**
 * TestCard
 *
 * A static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Smoke-test component: it takes no props, holds no state and wires up no
 * behaviour — the fields and buttons are visual elements, not live controls.
 *
 * The frame's palette sits outside this repo's theme tokens, so the card carries
 * the design's own literal values and deliberately does not follow the app theme.
 */

interface IconProps {
  className?: string;
}

const ChevronUp = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const GearIcon = ({ className }: IconProps) => (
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
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    aria-hidden="true"
    className={className}
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7.3v4.2" strokeLinecap="round" />
    <circle cx="8" cy="4.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

const FieldLabel = ({ children }: { children: string }) => (
  <div className="flex items-center gap-5">
    <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
      {children}
    </span>
    <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
  </div>
);

interface FieldProps {
  value: string;
  borderClassName: string;
  textClassName: string;
}

const Field = ({ value, borderClassName, textClassName }: FieldProps) => (
  <div
    className={`mt-3 flex h-9 w-full items-center bg-[#272822] px-[19px] ${borderClassName}`}
  >
    <span className={`truncate ${textClassName}`}>{value}</span>
  </div>
);

const ActionButton = ({ label }: { label: string }) => (
  <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]">
    <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
      {label}
    </span>
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#0d0d0d] px-5 pt-5 font-['Inter',sans-serif]"
  >
    <div className="flex items-start justify-between">
      <h2 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <GearIcon className="h-4 w-3.5 shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUp className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="min-w-0 truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-1.5">
      <ChevronUp className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <h3 className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[28px]">
      <FieldLabel>Personal Access Token</FieldLabel>
      <Field
        value="figd_xxxxxxxxxxxxxxxxxx"
        borderClassName="border border-[#a5adad]"
        textClassName="text-[11.5px] font-semibold leading-[13.92px] text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <FieldLabel>Design URL</FieldLabel>
      <Field
        value="https://www.figma.com/file/:"
        borderClassName="border-2 border-[#929291]"
        textClassName="text-[10.5px] font-semibold leading-[12.71px] text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <ActionButton label="Awesome" />
      <ActionButton label="Prepare" />
    </div>

    <h4 className="mt-[47px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h4>
  </div>
);

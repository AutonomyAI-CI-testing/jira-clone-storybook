import type { ReactNode } from "react";

/**
 * TestCard — a self-contained reproduction of the "UI magician Agent" panel
 * from the attached Figma frame.
 *
 * Smoke test: no props, no state, not wired to anything.
 *
 * The panel's colours and type sizes are the Figma file's own values, written
 * as Tailwind arbitrary values on purpose — that palette (near-black ground,
 * brown buttons) has no counterpart in this repo's semantic tokens, and the
 * design is the spec here.
 */

const HEADING = "text-[13.5px] font-semibold leading-[16.34px]";
const BODY = "text-[11.5px] font-semibold leading-[13.92px]";
const INPUT =
  "h-9 w-full rounded-none bg-[#272822] px-[19px] text-[11.5px] font-semibold text-[#e8e8e8] placeholder:text-[#737470]";

const ChevronUpIcon = ({ className }: { className: string }) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="h-4 w-[14px]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.14.35.44.62.81.75H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
  </svg>
);

const InfoIcon = () => (
  <svg
    viewBox="0 0 15 15"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.5" />
    <path d="M7.5 7.2v3.4" strokeLinecap="round" />
    <circle cx="7.5" cy="4.6" r="0.85" fill="currentColor" stroke="none" />
  </svg>
);

interface SectionRowProps {
  label: string;
  labelClassName: string;
  iconClassName: string;
}

const SectionRow = ({
  label,
  labelClassName,
  iconClassName,
}: SectionRowProps) => (
  <div className="flex items-center gap-2">
    <ChevronUpIcon className={iconClassName} />
    <span className={labelClassName}>{label}</span>
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

const Field = ({ id, label, placeholder, inputClassName }: FieldProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-4">
      <label htmlFor={id} className={`${BODY} text-[#a4a4a3]`}>
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      id={id}
      type="text"
      readOnly
      placeholder={placeholder}
      className={`${INPUT} ${inputClassName}`}
    />
  </div>
);

const PanelButton = ({ children }: { children: ReactNode }) => (
  <button
    type="button"
    className={`h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] ${BODY} text-[#8c8078]`}
  >
    {children}
  </button>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1e1e1e] px-5 py-5 text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between">
      <span className={`${HEADING} text-[#b5b5b5]`}>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="cursor-pointer text-[#b5b5b5]"
      >
        <SettingsIcon />
      </button>
    </div>

    <div className="mt-[18px]">
      <SectionRow
        label="From entire frame to a singl..."
        labelClassName={`${BODY} text-[#8b9291]`}
        iconClassName="h-[5px] w-2 text-[#8b9291]"
      />
    </div>

    <div className="mt-20">
      <SectionRow
        label="Add New Design"
        labelClassName={`${HEADING} text-[#b2b2b1]`}
        iconClassName="h-2 w-3 text-[#b2b2b1]"
      />
    </div>

    <div className="mt-3 flex flex-col gap-3">
      <Field
        id="testcard-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="border border-[#a5adad]"
      />
      <Field
        id="testcard-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
        inputClassName="border-2 border-[#929291]"
      />
    </div>

    <div className="mt-5 flex gap-[17px] pl-[24px]">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <span className={`mt-11 ${HEADING} text-[#b0b0b0]`}>Recent Breakdowns</span>
  </div>
);

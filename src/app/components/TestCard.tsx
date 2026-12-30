import type { ReactNode } from "react";

/**
 * TestCard — a standalone reproduction of the "UI magician Agent" settings panel
 * from the attached Figma frame.
 *
 * Self-contained on purpose: no props, no state and no data. Nothing in the app
 * renders it and no existing file imports it.
 */

interface IconProps {
  className?: string;
}

const GearIcon = ({ className = "" }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ className = "" }: IconProps) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 7 6 1l5 6" />
  </svg>
);

const InfoIcon = ({ className = "" }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8h.01" />
    <path d="M11 12h1v5h1" />
  </svg>
);

/** A read-only field: the design shows placeholder text, not an editable control. */
const Field = ({
  children,
  borderClassName,
}: {
  children: ReactNode;
  borderClassName: string;
}) => (
  <div
    className={`mt-2 flex items-center bg-[#272822] px-2.5 text-2xs text-[#737470] ${borderClassName}`}
  >
    {children}
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 font-primary"
  >
    <div className="-mx-5 h-[9px] bg-[#111111]" />

    <div className="flex items-center justify-between pt-3">
      <span className="text-sm font-primary-bold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <GearIcon className="h-4 w-3.5 text-[#b5b5b5]" />
    </div>

    <div className="mt-3 flex items-center gap-2 text-2xs text-[#8b9291]">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0" />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-16 flex items-center gap-2 text-sm text-[#b2b2b1]">
      <ChevronUpIcon className="h-2 w-3 shrink-0" />
      <span>Add New Design</span>
    </div>

    <div className="mt-7 flex items-center gap-2 text-2xs text-[#a4a4a3]">
      <span>Personal Access Token</span>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <Field borderClassName="h-9 border border-[#a5adad]">
      figd_xxxxxxxxxxxxxxxxxx
    </Field>

    <div className="mt-3.5 flex items-center gap-2 text-2xs text-[#a3a3a2]">
      <span>Design URL</span>
      <InfoIcon className="h-[15px] w-[15px] shrink-0" />
    </div>
    <Field borderClassName="h-[37px] border-2 border-[#929291] text-[#71726e]">
      https://www.figma.com/file/:
    </Field>

    <div className="mt-6 flex gap-3">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-auto pb-3 text-sm text-[#b0b0b0]">Recent Breakdowns</h2>
  </div>
);

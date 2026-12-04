/**
 * Static reproduction of the "UI magician Agent" Figma frame, built as a
 * self-contained smoke-test component: no props, no data, no interactivity.
 *
 * Colours are literal values read off the design image. The panel is a dark
 * Figma-plugin surface whose palette — and rust action buttons — has no
 * equivalent in this app's token set, and the card has to render the same
 * whatever theme is active.
 */

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M3.5 10.5 8 6l4.5 4.5" />
  </svg>
);

const GearIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3.2" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.11-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.56-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1.03z" />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 16.5V11" />
    <path d="M12 8.1h.01" />
  </svg>
);

const Field = ({ label, placeholder }: FieldProps) => (
  <label className="mt-5 block">
    <span className="flex items-center gap-2">
      <span className="font-primary-bold text-[15px] leading-5 text-[#dcdcdc]">
        {label}
      </span>
      <InfoIcon className="h-[18px] w-[18px] shrink-0 text-[#c4c4c4]" />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className="mt-3 h-14 w-full rounded-md border border-[#4a4a4a] bg-[#242424] px-4 font-primary-light text-[15px] text-[#e6e6e6] placeholder:text-[#8a8a8a]"
    />
  </label>
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[508px] rounded-md bg-[#1e1e1e] p-5 font-primary text-[#e6e6e6]"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-[17px] leading-6 text-[#f0f0f0]">
          UI magician Agent
        </h1>
        <GearIcon className="h-5 w-5 shrink-0 text-[#d0d0d0]" />
      </div>

      <div className="mt-5 flex items-center gap-2 text-[#9a9a9a]">
        <ChevronUpIcon className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate font-primary-light text-[15px]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <ChevronUpIcon className="h-4 w-4 shrink-0 text-[#f0f0f0]" />
        <h2 className="font-primary-black text-[19px] leading-6 text-[#f0f0f0]">
          Add New Design
        </h2>
      </div>

      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxxxx"
      />
      <Field label="Design URL" placeholder="https://www.figma.com/file:" />

      <div className="mt-8 flex gap-5">
        <button
          type="button"
          className="h-16 w-[170px] rounded-md bg-[#9c4a1e] font-primary-bold text-[17px] text-[#d8c6bd] hover:bg-[#b0561f]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-16 w-[170px] rounded-md bg-[#9c4a1e] font-primary-bold text-[17px] text-[#d8c6bd] hover:bg-[#b0561f]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-24 font-primary-black text-[19px] leading-6 text-[#f0f0f0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

interface IconProps {
  className?: string;
}

interface FieldProps {
  label: string;
  placeholder: string;
}

interface IconProps {
  className: string;
}

const GearIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 14 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="7" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="7" cy="8" r="4.4" stroke="currentColor" strokeWidth="1.4" />
    <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M11.4 8h2.4" />
      <path d="M10.11 11.11l1.7 1.7" />
      <path d="M7 12.4v2.4" />
      <path d="M3.89 11.11l-1.7 1.7" />
      <path d="M2.6 8H.2" />
      <path d="M3.89 4.89l-1.7-1.7" />
      <path d="M7 3.6V1.2" />
      <path d="M10.11 4.89l1.7-1.7" />
    </g>
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 8 5"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M.75 4.25 4 .9l3.25 3.35"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    viewBox="0 0 15 15"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="7.5" cy="4.5" r=".9" fill="currentColor" />
    <path
      d="M7.5 6.8v4.2"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

interface FieldLabelProps {
  htmlFor: string;
  children: string;
  className: string;
}

const FieldLabel = ({ htmlFor, children, className }: FieldLabelProps) => (
  <div className={`flex items-center gap-2 px-5 text-[11.5px] ${className}`}>
    <label htmlFor={htmlFor}>{children}</label>
    <InfoIcon className="h-[15px] w-[15px] shrink-0" />
  </div>
);

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary"
    >
      <div className="flex items-center justify-between px-5 pt-5">
        <span className="text-[13.5px] font-primary-bold text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon className="h-[16px] w-[14px] shrink-0 text-[#b5b5b5]" />
      </div>

      <div className="mt-5 flex items-center gap-2 px-5 text-[11.5px] text-[#8b9291]">
        <ChevronUpIcon className="h-[5px] w-[8px] shrink-0" />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[68px] flex items-center gap-1.5 px-6 text-[13.5px] font-primary-bold text-[#b2b2b1]">
        <ChevronUpIcon className="h-[8px] w-[12px] shrink-0" />
        <span>Add New Design</span>
      </div>

      <FieldLabel htmlFor="test-card-token" className="mt-8 text-[#a4a4a3]">
        Personal Access Token
      </FieldLabel>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mx-5 mt-2 h-9 border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470] focus-visible:outline-[#a5adad]"
      />

      <FieldLabel htmlFor="test-card-url" className="mt-6 text-[#a3a3a2]">
        Design URL
      </FieldLabel>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mx-5 mt-2 h-9 border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] text-[#71726e] placeholder:text-[#71726e] focus-visible:outline-[#929291]"
      />

      <div className="mt-6 flex gap-4 px-6">
        <button
          type="button"
          className="flex-1 rounded bg-[#843A17] py-2.5 text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex-1 rounded bg-[#843A17] py-2.5 text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <div className="mt-[46px] px-5 text-[13.5px] font-primary-bold text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

/**
 * TestCard — a static reproduction of the "Add New Design" Figma frame.
 *
 * Self-contained and prop-less by design: this is a smoke test of the
 * design-to-component path, so the markup mirrors the frame's placeholder
 * content and nothing here is wired to state or data.
 */

const SettingsIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 14 16"
    className="h-4 w-[14px] shrink-0 text-[#b5b5b5]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
  >
    <circle cx="7" cy="8" r="2.4" />
    <path d="M7 1.4v1.9M7 12.7v1.9M1.4 8h1.9M10.7 8h1.9M3.05 4.05l1.35 1.35M9.6 10.6l1.35 1.35M3.05 11.95l1.35-1.35M9.6 5.4l1.35-1.35" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 15 15"
    className="h-[15px] w-[15px] shrink-0 text-[#b5b5b5]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
  >
    <circle cx="7.5" cy="7.5" r="6.75" />
    <path d="M7.5 6.7v3.9" strokeLinecap="round" />
    <path d="M7.5 4.4h.01" strokeLinecap="round" strokeWidth="1.8" />
  </svg>
);

const ChevronIcon = ({ className }: { className: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-[62px] font-primary-bold text-[11.5px] leading-[1.2] text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between">
        <h1 className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</h1>
        <SettingsIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronIcon className="h-[5px] w-2 shrink-0 text-[#b5b5b5]" />
        <span className="truncate text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <h2 className="mt-[77px] flex items-center gap-[5px] text-[13.5px] text-[#b2b2b1]">
        <ChevronIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
        Add New Design
      </h2>

      <label
        htmlFor="test-card-personal-access-token"
        className="mt-[28px] flex items-center gap-[20px] text-[11.5px] text-[#a4a4a3]"
      >
        Personal Access Token
        <InfoIcon />
      </label>
      <input
        id="test-card-personal-access-token"
        defaultValue="figd_xxxxxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-9 w-[211px] rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] outline-none"
      />

      <label
        htmlFor="test-card-design-url"
        className="mt-[11px] flex items-center gap-[20px] text-[11.5px] text-[#a3a3a2]"
      >
        Design URL
        <InfoIcon />
      </label>
      <input
        id="test-card-design-url"
        defaultValue="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] px-5 text-[11.5px] text-[#71726e] outline-none"
      />

      <div className="mt-[22px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

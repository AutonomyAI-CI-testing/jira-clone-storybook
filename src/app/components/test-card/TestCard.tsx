/**
 * TestCard — the attached Figma frame ("UI magician Agent" panel) as a single
 * self-contained component. Smoke test: no props, no state, approximate visuals.
 *
 * The frame is a fixed 254 x 508 panel; every block sits at its measured
 * coordinate, so the offsets below read against the Figma export's style guide.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="relative h-[508px] w-[254px] overflow-hidden bg-[#1c1d17] font-primary antialiased"
    >
      {/* top strip */}
      <div className="absolute left-0 top-0 h-[9px] w-[254px] bg-[#161613]" />

      {/* header */}
      <span className="absolute left-[20px] top-[20px] text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="absolute left-[216px] top-[20px] h-[16px] w-[14px] text-[#b8b8b8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3.2" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H2.8a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.4 8.6a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V2.6a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
      </svg>

      {/* collapsed source row */}
      <svg
        aria-hidden="true"
        viewBox="0 0 8 5"
        className="absolute left-[23px] top-[57px] h-[5px] w-[8px] text-[#c3c8c6]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 4 4 1l3 3" />
      </svg>
      <span className="absolute left-[40px] top-[54px] text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>

      {/* section heading */}
      <svg
        aria-hidden="true"
        viewBox="0 0 12 8"
        className="absolute left-[26px] top-[150px] h-[8px] w-[12px] text-[#c3c8c6]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1 6.5 6 1.5l5 5" />
      </svg>
      <span className="absolute left-[43px] top-[145px] text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>

      {/* personal access token field */}
      <span className="absolute left-[20px] top-[189px] text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
        Personal Access Token
      </span>
      <InfoIcon className="absolute left-[173px] top-[187px] h-[15px] w-[15px]" />
      <div className="absolute left-[20px] top-[215px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
        <input
          readOnly
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          aria-label="Personal Access Token"
          className="w-full bg-transparent text-[11.5px] font-semibold leading-[13.92px] text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      {/* design url field */}
      <span className="absolute left-[20px] top-[262px] text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
        Design URL
      </span>
      <InfoIcon className="absolute left-[100px] top-[260px] h-[15px] w-[15px]" />
      <div className="absolute left-[20px] top-[287px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-[18px]">
        <input
          readOnly
          type="text"
          placeholder="https://www.figma.com/file/:"
          aria-label="Design URL"
          className="w-full bg-transparent text-[10.5px] font-semibold leading-[12.71px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      {/* actions */}
      <button
        type="button"
        className="absolute left-[44px] top-[347px] h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="absolute left-[146px] top-[346px] h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>

      {/* recent breakdowns */}
      <span className="absolute left-[20px] top-[430px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

/** The small circled "i" the frame repeats beside the two field labels. */
const InfoIcon = ({ className }: { className?: string }): JSX.Element => (
  <svg
    aria-hidden="true"
    viewBox="0 0 15 15"
    className={className}
    fill="none"
    stroke="#b8b8b8"
    strokeWidth="1"
  >
    <circle cx="7.5" cy="7.5" r="6.7" />
    <path d="M7.5 6.6v3.6" strokeLinecap="round" />
    <path d="M7.5 4.5h.01" strokeLinecap="round" />
  </svg>
);

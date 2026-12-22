export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-[62px] pt-5 font-primary-bold"
  >
    {/* Title row */}
    <div className="flex items-center justify-between text-[13.5px] leading-[16px] text-[#b5b5b5]">
      <span>UI magician Agent</span>
      <GearIcon />
    </div>

    {/* Collapse line */}
    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[14px] text-[#8b9291]">
      <ChevronUp width={8} height={5} />
      <span>From entire frame to a singl...</span>
    </div>

    {/* Section heading */}
    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px] text-[13.5px] leading-[16px] text-[#b2b2b1]">
      <ChevronUp width={12} height={8} />
      <span>Add New Design</span>
    </div>

    {/* Personal Access Token field */}
    <div className="mt-[28px] flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a4a4a3]">
      <span>Personal Access Token</span>
      <InfoIcon />
    </div>
    <input
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-[36px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#a4a4a3] outline-none placeholder:text-[#737470]"
    />

    {/* Design URL field */}
    <div className="mt-[11px] flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a3a3a2]">
      <span>Design URL</span>
      <InfoIcon />
    </div>
    <input
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[13px] text-[#a3a3a2] outline-none placeholder:text-[#71726e]"
    />

    {/* Actions */}
    <div className="mt-[22px] flex items-center justify-center gap-[17px]">
      {actionLabels.map((label) => (
        <button key={label} type="button" className={actionButtonStyles}>
          {label}
        </button>
      ))}
    </div>

    {/* Footer heading */}
    <span className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const actionLabels = ["Awesome", "Prepare"];

const actionButtonStyles =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]";

const ChevronUp = ({ width, height }: ChevronUpProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d={`M1 ${height - 1}L${width / 2} 1L${width - 1} ${height - 1}`}
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="7" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M7 0.8v1.6M7 13.6v1.6M0.9 8h1.6M11.5 8h1.6M2.7 3.7l1.1 1.1M10.2 11.2l1.1 1.1M11.3 3.7l-1.1 1.1M3.8 11.2l-1.1 1.1"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.8" stroke="currentColor" strokeWidth="1" />
    <path
      d="M7.5 6.8v3.6"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.4" r="0.8" fill="currentColor" />
  </svg>
);

interface ChevronUpProps {
  width: number;
  height: number;
}

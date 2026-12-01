/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained and non-interactive: it takes no props, holds no state and
 * nothing on it does anything. The fields are read-only placeholders and the
 * buttons have no behaviour. The palette is written as literal values because
 * the frame's near-black/rust scheme has no equivalent in the semantic tokens.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <ChevronUpIcon height={5} stroke="#8b9291" width={8} />
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <ChevronUpIcon height={8} stroke="#b2b2b1" width={12} />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[18px]">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <InfoIcon />
      </div>
      <input
        aria-label="Personal Access Token"
        className="mt-[12px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[18px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] outline-none"
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        readOnly
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-[18px]">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <InfoIcon />
      </div>
      <input
        aria-label="Design URL"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e] outline-none"
        defaultValue="https://www.figma.com/file/:"
        readOnly
      />

      {/* Actions */}
      <div className="mt-[23px] flex justify-end gap-[17px]">
        <button className={actionButtonClass} type="button">
          Awesome
        </button>
        <button className={actionButtonClass} type="button">
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <span className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const actionButtonClass =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]";

const ChevronUpIcon = ({ width, height, stroke }: ChevronUpIconProps) => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    width={width}
  >
    <path
      d={`M1 ${height - 1}L${width / 2} 1L${width - 1} ${height - 1}`}
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    />
  </svg>
);

interface ChevronUpIconProps {
  width: number;
  height: number;
  stroke: string;
}

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="15"
    viewBox="0 0 15 15"
    width="15"
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="#a4a4a3" />
    <path d="M7.5 7v3.5" stroke="#a4a4a3" strokeLinecap="round" />
    <circle cx="7.5" cy="4.5" fill="#a4a4a3" r="0.75" />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="16"
    stroke="#a3a3a2"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    width="14"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

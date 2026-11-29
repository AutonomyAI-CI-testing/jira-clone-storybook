/**
 * Static reproduction of the "UI magician Agent" frame from Figma, built as a
 * self-contained smoke test: no props, no state, no interactivity.
 *
 * The frame's palette has no equivalent in this repo's semantic token set, so
 * the measured values from the design are used as literal Tailwind values.
 */

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[12px]">
        <ChevronUp width={8} height={5} color="#8b9291" />
        <span className="font-primary-light text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[12px]">
        <ChevronUp width={12} height={8} color="#b2b2b1" />
        <h3 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-[25px]">
        <FieldLabel>Personal Access Token</FieldLabel>
      </div>

      <input
        type="text"
        readOnly
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[13px] h-[36px] w-full border border-[#a5adad] bg-[#272822] px-[18px] font-primary-light text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[9px]">
        <FieldLabel>Design URL</FieldLabel>
      </div>

      <input
        type="text"
        readOnly
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[12px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] font-primary-light text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />

      <div className="mt-[20px] ml-[24px] flex gap-[17px]">
        {["Awesome", "Prepare"].map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h3 className="mt-[49px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const FieldLabel = ({ children }: FieldLabelProps): JSX.Element => (
  <div className="flex items-center gap-[12px]">
    <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      {children}
    </span>
    <InfoIcon />
  </div>
);

const ChevronUp = ({
  width,
  height,
  color,
}: ChevronUpProps): JSX.Element => (
  <svg
    aria-hidden="true"
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke={color}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
  >
    <circle cx="7.5" cy="7.5" r="6.6" stroke="#b5b5b5" strokeWidth="1.1" />
    <path
      d="M7.5 6.8v4"
      stroke="#b5b5b5"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.4" r="0.8" fill="#b5b5b5" />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#b5b5b5"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

interface FieldLabelProps {
  children: string;
}

interface ChevronUpProps {
  width: number;
  height: number;
  color: string;
}

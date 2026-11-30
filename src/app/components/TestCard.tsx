const ICON_STROKE = "#8b9291";

const ChevronUp = ({ width }: { width: number }) => (
  <svg
    width={width}
    height={width * 0.625}
    viewBox="0 0 16 10"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M1.5 8.5L8 2L14.5 8.5"
      stroke={ICON_STROKE}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="9.5" stroke={ICON_STROKE} strokeWidth="1.7" />
    <path
      d="M12 16.5V11"
      stroke={ICON_STROKE}
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <circle cx="12" cy="7.75" r="1.15" fill={ICON_STROKE} />
  </svg>
);

const GearIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="3.2" stroke={ICON_STROKE} strokeWidth="1.7" />
    <path
      d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.09A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.09A1.7 1.7 0 0 0 19.4 15Z"
      stroke={ICON_STROKE}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Label = ({ htmlFor, children }: LabelProps) => (
  <div className="flex items-center gap-4">
    <label htmlFor={htmlFor} className="text-[11.5px] text-[#a4a4a3]">
      {children}
    </label>
    <InfoIcon />
  </div>
);

interface LabelProps {
  htmlFor: string;
  children: string;
}

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] px-5 py-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h2 className="text-[13.5px] text-[#b5b5b5]">UI magician Agent</h2>
      <button type="button" aria-label="Settings" className="p-0">
        <GearIcon />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUp width={8} />
      <span className="truncate text-[11.5px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <ChevronUp width={12} />
      <h3 className="text-[13.5px] text-[#b2b2b1]">Add New Design</h3>
    </div>

    <div className="mt-7">
      <Label htmlFor="test-card-token">Personal Access Token</Label>
      <input
        id="test-card-token"
        name="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <Label htmlFor="test-card-url">Design URL</Label>
      <input
        id="test-card-url"
        name="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[20px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h3 className="mt-[47px] text-[13.5px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

export default TestCard;

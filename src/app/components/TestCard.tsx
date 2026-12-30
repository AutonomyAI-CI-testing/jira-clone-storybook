import cx from "classix";

// Smoke-test component built from a Figma frame. Self-contained, no props.
// Its palette is the frame's own (not the app's theme tokens) because this
// card is a one-off render check and is never themed.
const ACTION_BUTTON =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

const FIELD_LABEL = "text-[11.5px] leading-[13.92px]";

const FIELD = "mt-3 w-full bg-[#272822] px-3";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      {/* Collapsed section line */}
      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUp width={8} height={5} color="#8b9291" />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Add New Design */}
      <div className="mt-[83px] flex items-center gap-2">
        <ChevronUp width={12} height={8} color="#b2b2b1" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-3">
        <label
          htmlFor="testElem-token"
          className={cx(FIELD_LABEL, "text-[#a4a4a3]")}
        >
          Personal Access Token
        </label>
        <InfoIcon color="#a4a4a3" />
      </div>
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(
          FIELD,
          "h-9 border border-[#a5adad] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
        )}
      />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-3">
        <label
          htmlFor="testElem-url"
          className={cx(FIELD_LABEL, "text-[#a3a3a2]")}
        >
          Design URL
        </label>
        <InfoIcon color="#a3a3a2" />
      </div>
      <input
        id="testElem-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={cx(
          FIELD,
          "h-[37px] border-2 border-[#929291] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
        )}
      />

      {/* Actions */}
      <div className="mt-[22px] flex gap-4">
        <button type="button" className={ACTION_BUTTON}>
          Awesome
        </button>
        <button type="button" className={ACTION_BUTTON}>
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

const GearIcon = (): JSX.Element => {
  return (
    <svg
      width={14}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#b5b5b5"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
};

const ChevronUp = ({ width, height, color }: ChevronUpProps): JSX.Element => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 12 8"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 7 6 1l5 6" />
    </svg>
  );
};

const InfoIcon = ({ color }: InfoIconProps): JSX.Element => {
  return (
    <svg
      width={15}
      height={15}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
};

interface ChevronUpProps {
  width: number;
  height: number;
  color: string;
}

interface InfoIconProps {
  color: string;
}

import cx from "classix";

/**
 * Standalone reproduction of the "UI magician Agent" panel from the Test Page
 * Figma frame. Self-contained and static: it takes no props, holds no state and
 * is not wired into any route.
 *
 * Values (sizes, colours, positions) are taken from the frame's style guide at
 * 1x — the card is 254x508.
 */

const GEAR_TEETH: [number, number, number, number][] = [
  [7, 3.4, 7, 1.6],
  [7, 12.6, 7, 14.4],
  [2.4, 8, 0.6, 8],
  [11.6, 8, 13.4, 8],
  [3.75, 4.75, 2.48, 3.48],
  [10.25, 4.75, 11.52, 3.48],
  [3.75, 11.25, 2.48, 12.52],
  [10.25, 11.25, 11.52, 12.52],
];

const ACTION_LABELS = ["Awesome", "Prepare"];

function GearIcon() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#d0d0d0]"
    >
      <circle cx="7" cy="8" r="4.6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="7" cy="8" r="2.1" stroke="currentColor" strokeWidth="1.2" />
      {GEAR_TEETH.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}-${x2}-${y2}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

interface ChevronProps {
  width: number;
  height: number;
  className?: string;
}

/** Upward chevron, drawn on the frame's 8x5 and 12x8 sizes. */
function ChevronUp({ width, height, className }: ChevronProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={cx("shrink-0 text-[#d0d0d0]", className)}
    >
      <path
        d={`M1 ${height - 1.2} L${width / 2} 1.2 L${width - 1} ${height - 1.2}`}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#b5b5b5]"
    >
      <circle
        cx="7.5"
        cy="7.5"
        r="6.3"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="7.5" cy="4.7" r="0.8" fill="currentColor" />
      <path
        d="M7.5 6.9V10.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface FieldGroupProps {
  /** Wrapper spacing, so the two groups sit at the frame's own offsets. */
  className?: string;
  id: string;
  label: string;
  labelClassName: string;
  placeholder: string;
  inputClassName: string;
}

/** A label row with its info icon, plus the field it labels. */
function FieldGroup({
  className,
  id,
  label,
  labelClassName,
  placeholder,
  inputClassName,
}: FieldGroupProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-[10px]">
        <label
          htmlFor={id}
          className={cx(
            "whitespace-nowrap text-[11.5px] leading-[13.92px]",
            labelClassName
          )}
        >
          {label}
        </label>
        <InfoIcon />
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className={cx(
          "mt-[12px] block w-[211px] text-[11.5px] text-[#b5b5b5]",
          inputClassName
        )}
      />
    </div>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-black px-5 pt-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between pr-1">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center">
        <ChevronUp width={8} height={5} className="ml-[3px]" />
        <span className="ml-[9px] truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center">
        <ChevronUp width={12} height={8} className="ml-[6px]" />
        <span className="ml-[5px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <FieldGroup
        className="mt-[26px]"
        id="test-card-token"
        label="Personal Access Token"
        labelClassName="text-[#a4a4a3]"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxxxx"
        inputClassName="h-[36px] border border-[#a5adad] bg-[#272822] pl-[19px] placeholder:text-[#737470]"
      />

      <FieldGroup
        className="mt-[9px]"
        id="test-card-url"
        label="Design URL"
        labelClassName="text-[#a3a3a2]"
        placeholder="https://www.figma.com/file/"
        inputClassName="h-[37px] border-2 border-[#929291] bg-[#272822] pl-[20px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-[24px]">
        {ACTION_LABELS.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
}

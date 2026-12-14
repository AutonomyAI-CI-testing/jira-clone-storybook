import cx from "classix";
import type { ReactNode } from "react";

const FIELD_BOX = "mt-[10px] w-[211px] border bg-[#272822]";
const FIELD_INPUT =
  "h-full w-full border-none bg-transparent px-2.5 text-[11.5px] leading-[14px] text-[#A4A4A3] placeholder:text-[#737470]";
const ACTION_BUTTON =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]";

export function TestCard() {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] overflow-hidden bg-[#1C1D17] pb-[62px] font-primary-bold"
    >
      <div className="h-[9px] w-full bg-[#22231C]" aria-hidden="true" />

      <div className="flex items-start justify-between px-5 pt-[11px]">
        <h2 className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-4 w-[14px] shrink-0 cursor-pointer items-center justify-center text-[#B5B5B5]"
        >
          <GearIcon />
        </button>
      </div>

      <div className="flex items-center gap-2 px-5 pt-[18px] text-[#8B9291]">
        <ChevronIcon width={8} height={5} />
        <p className="min-w-0 truncate text-[11.5px] leading-[14px]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="flex items-center gap-2 px-5 pt-[77px] text-[#B2B2B1]">
        <ChevronIcon width={12} height={8} />
        <h3 className="text-[13.5px] leading-[16px]">Add New Design</h3>
      </div>

      <div className="px-5 pt-[28px]">
        <FieldLabel htmlFor="test-card-access-token">
          Personal Access Token
        </FieldLabel>
        <div className={cx(FIELD_BOX, "h-[37px] border-[#A5ADAD]")}>
          <input
            id="test-card-access-token"
            type="text"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            className={FIELD_INPUT}
          />
        </div>
      </div>

      <div className="px-5 pt-[12px]">
        <FieldLabel htmlFor="test-card-design-url">Design URL</FieldLabel>
        <div className={cx(FIELD_BOX, "h-[37px] border-2 border-[#929291]")}>
          <input
            id="test-card-design-url"
            type="text"
            placeholder="https://www.figma.com/file/:"
            className={cx(
              FIELD_INPUT,
              "text-[10.5px] leading-[13px] placeholder:text-[#71726E]"
            )}
          />
        </div>
      </div>

      <div className="flex gap-[17px] px-5 pt-[24px]">
        <button type="button" className={ACTION_BUTTON}>
          Awesome
        </button>
        <button type="button" className={ACTION_BUTTON}>
          Prepare
        </button>
      </div>

      <h3 className="px-5 pt-[47px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

function FieldLabel({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 text-[#A4A4A3]">
      <label htmlFor={htmlFor} className="text-[11.5px] leading-[14px]">
        {children}
      </label>
      <InfoIcon />
    </div>
  );
}

interface ChevronIconProps {
  width: number;
  height: number;
}

function ChevronIcon({ width, height }: ChevronIconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d={`M1 ${height - 1} L${width / 2} 1 L${width - 1} ${height - 1}`} />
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
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <circle cx="7.5" cy="7.5" r="6.6" />
      <path d="M7.5 6.9v3.4" strokeLinecap="round" />
      <circle cx="7.5" cy="4.6" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="3" />
      <line x1="8" y1="5" x2="8" y2="2" />
      <line x1="8" y1="5" x2="8" y2="2" transform="rotate(45 8 8)" />
      <line x1="8" y1="5" x2="8" y2="2" transform="rotate(90 8 8)" />
      <line x1="8" y1="5" x2="8" y2="2" transform="rotate(135 8 8)" />
    </svg>
  );
}

import type { ReactNode } from "react";
import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

interface FieldLabelProps {
  children: ReactNode;
  className?: string;
}

const FieldLabel = ({ children, className }: FieldLabelProps) => (
  <div
    className={cx(
      "flex items-center gap-6 text-[11.5px] leading-[13.92px]",
      className,
    )}
  >
    <span className="font-primary-bold">{children}</span>
    <FiInfo aria-hidden size={15} />
  </div>
);

interface FieldBoxProps {
  children: ReactNode;
  className?: string;
}

const FieldBox = ({ children, className }: FieldBoxProps) => (
  <div className={cx("flex w-[211px] items-center border-2 bg-[#272822]", className)}>
    {children}
  </div>
);

const ACTIONS = ["Awesome", "Prepare"];

/**
 * Static panel reproduced from the "UI magician Agent" Figma frame.
 * Self-contained smoke test: no props, no state, not wired into the app.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[61px] pt-5 font-primary text-[#B5B5B5]"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <FiSettings aria-hidden className="mt-[2px]" size={16} />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[11.5px] leading-[13.92px] text-[#8B9291]">
        <FiChevronUp aria-hidden size={10} />
        <span>From entire frame to a singl...</span>
      </div>

      <div className="mt-[77px] flex items-center gap-[9px] pl-[6px] text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        <FiChevronUp aria-hidden size={12} />
        <span className="font-primary-bold">Add New Design</span>
      </div>

      <FieldLabel className="mt-[28px] text-[#A4A4A3]">
        Personal Access Token
      </FieldLabel>
      <FieldBox className="mt-3 h-9 border-[#A5ADAD] px-[17px] font-primary-light text-[11.5px] leading-[13.92px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </FieldBox>

      <FieldLabel className="mt-[11px] text-[#A3A3A2]">Design URL</FieldLabel>
      <FieldBox className="mt-[11px] h-[37px] border-[#929291] px-[18px] font-primary-light text-[10.5px] leading-[12.71px] text-[#71726E]">
        https://www.figma.com/file/:
      </FieldBox>

      <div className="mt-[22px] flex gap-[17px] pl-6">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
          >
            {action}
          </button>
        ))}
      </div>

      <div className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </div>
    </div>
  );
}

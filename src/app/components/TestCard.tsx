import cx from "classix";
import type { ReactNode } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const metaTextClass = "text-[11.5px] leading-[13.92px]";
const headingTextClass = "font-primary-bold text-[13.5px] leading-[16.34px]";
const fieldClass =
  "mt-3 h-9 w-full bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none";
const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]";
const actionLabels = ["Awesome", "Prepare"];

const FieldLabel = ({ children, className }: FieldLabelProps) => (
  <div className={cx("flex items-center gap-4", className)}>
    <span className={cx(metaTextClass, "text-[#a4a4a3]")}>{children}</span>
    <FiInfo
      aria-hidden="true"
      className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
    />
  </div>
);

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary"
    >
      <div className="flex items-center justify-between">
        <span className={cx(headingTextClass, "text-[#b5b5b5]")}>
          UI magician Agent
        </span>
        <FiSettings
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[#b5b5b5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <FiChevronUp
          aria-hidden="true"
          className="h-3 w-3 shrink-0 text-[#8b9291]"
        />
        <span className={cx(metaTextClass, "text-[#8b9291]")}>
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-3">
        <FiChevronUp
          aria-hidden="true"
          className="h-3 w-3 shrink-0 text-[#b2b2b1]"
        />
        <span className={cx(headingTextClass, "text-[#b2b2b1]")}>
          Add New Design
        </span>
      </div>

      <FieldLabel className="mt-7">Personal Access Token</FieldLabel>
      <input
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(fieldClass, "border border-[#a5adad]")}
      />

      <FieldLabel className="mt-3">Design URL</FieldLabel>
      <input
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className={cx(fieldClass, "border-2 border-[#929291]")}
      />

      <div className="ml-6 mt-5 flex items-start gap-[17px]">
        {actionLabels.map((label) => (
          <button key={label} type="button" className={actionButtonClass}>
            {label}
          </button>
        ))}
      </div>

      <h2 className={cx(headingTextClass, "mt-[46px] text-[#b0b0b0]")}>
        Recent Breakdowns
      </h2>
    </div>
  );
};

interface FieldLabelProps {
  children: ReactNode;
  className?: string;
}

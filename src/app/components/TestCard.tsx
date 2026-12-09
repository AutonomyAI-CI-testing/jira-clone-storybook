import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import cx from "classix";

interface FieldLabelProps {
  label: string;
  hint: string;
  className?: string;
}

const FieldLabel = ({ label, hint, className }: FieldLabelProps) => (
  <div className={cx("flex items-center gap-5", className)}>
    <span className="text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
      {label}
    </span>
    <FiInfo
      role="img"
      aria-label={hint}
      size={15}
      className="shrink-0 text-[#A4A4A3]"
    />
  </div>
);

interface CardButtonProps {
  label: string;
}

const CardButton = ({ label }: CardButtonProps) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
  >
    {label}
  </button>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
        UI magician Agent
      </span>
      <FiSettings
        role="img"
        aria-label="Open settings"
        size={16}
        className="shrink-0 text-[#B5B5B5]"
      />
    </div>

    <div className="mt-[17px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        size={10}
        className="shrink-0 text-[#8B9291]"
      />
      <span className="text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        size={12}
        className="shrink-0 text-[#B2B2B1]"
      />
      <span className="text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <FieldLabel
      label="Personal Access Token"
      hint="Where to find your personal access token"
      className="mt-[27px]"
    />
    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
    />

    <FieldLabel
      label="Design URL"
      hint="The Figma URL to break down"
      className="mt-[11px]"
    />
    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-5 text-[11.5px] leading-[13.92px] text-[#71726E] placeholder:text-[#71726E]"
    />

    <div className="mt-[23px] flex items-center gap-[17px] pl-6">
      <CardButton label="Awesome" />
      <CardButton label="Prepare" />
    </div>

    <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

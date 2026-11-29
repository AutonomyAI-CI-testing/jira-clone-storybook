import cx from "classix";
import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame.
 * Self-contained: no props, no state, no data.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1c1c1c] px-5 py-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button type="button" aria-label="Settings" className="text-[#b5b5b5]">
        <HiOutlineCog aria-hidden="true" size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <HiOutlineChevronUp
        aria-hidden="true"
        size={10}
        className="shrink-0 text-[#8b9291]"
      />
      <span className="truncate font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <HiOutlineChevronUp
        aria-hidden="true"
        size={14}
        className="shrink-0 text-[#b2b2b1]"
      />
      <h3 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />
    <Field
      className="mt-3"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      emphasis
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

interface FieldProps {
  className?: string;
  emphasis?: boolean;
  label: string;
  placeholder: string;
}

const Field = ({
  className,
  emphasis = false,
  label,
  placeholder,
}: FieldProps) => (
  <label className={cx("block", className)}>
    <span className="flex items-center gap-2 font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
      {label}
      <HiOutlineInformationCircle aria-hidden="true" size={15} />
    </span>
    <input
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[14px] text-[#b0b0b0] placeholder:text-[#737470]",
        emphasis ? "border-2 border-[#929291]" : "border border-[#a5adad]"
      )}
    />
  </label>
);

interface CardButtonProps {
  children: string;
}

const CardButton = ({ children }: CardButtonProps) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]"
  >
    {children}
  </button>
);

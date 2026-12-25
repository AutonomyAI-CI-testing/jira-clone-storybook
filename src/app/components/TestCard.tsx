import cx from "classix";

/**
 * Static reproduction of the "UI magician Agent" panel from the Figma frame in
 * `task/attachments/1/1-figma.png`. Fixed 254x508px canvas, no props, no data
 * and no behaviour: every offset below is the frame's own coordinate at 1x.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem">
    <div className="relative h-[508px] w-[254px] bg-[#000000] font-primary-bold">
      <h1 className="absolute left-[20px] top-[20px] text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>

      <GearIcon className="absolute right-[24px] top-[20px] h-[16px] w-[14px] text-[#b5b5b5]" />

      <div className="absolute left-[23px] top-[54px] flex items-center gap-[9px]">
        <UpChevron className="h-[5px] w-[8px] shrink-0 text-[#8b9291]" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="absolute left-[26px] top-[145px] flex items-center gap-[5px]">
        <UpChevron className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]" />
        <h2 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <Field
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="top-[189px]"
        inputClassName="h-[36px] border border-[#a5adad] placeholder:text-[11.5px] placeholder:text-[#737470]"
      />

      <Field
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="top-[262px]"
        inputClassName="h-[37px] border-2 border-[#929291] pl-[20px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
      />

      <FrameButton label="Awesome" className="left-[44px] top-[347px]" />
      <FrameButton label="Prepare" className="left-[146px] top-[346px]" />

      <h2 className="absolute left-[20px] top-[430px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  </div>
);

const Field = ({
  label,
  placeholder,
  className,
  inputClassName,
}: FieldProps) => (
  <div className={cx("absolute left-[20px] w-[211px]", className)}>
    <div className="flex items-center gap-[16px]">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
    </div>
    <input
      type="text"
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-[11px] w-full bg-[#272822] pl-[19px] text-[11.5px] leading-[13.92px] text-[#737470] outline-none",
        inputClassName
      )}
    />
  </div>
);

const FrameButton = ({ label, className }: FrameButtonProps) => (
  <button
    type="button"
    className={cx(
      "absolute h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]",
      className
    )}
  >
    {label}
  </button>
);

const UpChevron = ({ className }: IconProps) => (
  <svg viewBox="0 0 12 8" fill="none" aria-hidden="true" className={className}>
    <path
      d="M1 7 6 1.5 11 7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <circle cx="8" cy="8" r="7.2" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M8 7.2v3.7"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.8" r="0.95" fill="currentColor" />
  </svg>
);

const GearIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
    <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M8 1.2v2M8 12.8v2M14.8 8h-2M3.2 8h-2M12.8 3.2l-1.4 1.4M4.6 11.4l-1.4 1.4M12.8 12.8l-1.4-1.4M4.6 4.6 3.2 3.2"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

interface FieldProps {
  label: string;
  placeholder: string;
  className: string;
  inputClassName: string;
}

interface FrameButtonProps {
  label: string;
  className: string;
}

interface IconProps {
  className: string;
}

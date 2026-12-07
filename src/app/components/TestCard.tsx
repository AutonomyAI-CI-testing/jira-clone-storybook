import cx from "classix";

// Smoke-test component: a static reproduction of the "UI magician Agent" Figma
// frame. It takes no props and holds no state on purpose — it exists only to be
// rendered once.
export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className="w-[254px] bg-black px-5 pb-[62px] pt-5">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <ChevronUpIcon width={8} height={5} className="text-[#b2b2b1]" />
        <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-3">
        <ChevronUpIcon width={12} height={8} className="text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <FieldLabel text="Personal Access Token" />
      <div className="mt-[10px] flex h-[39px] w-[214px] items-center border border-[#a5adad] bg-[#272822] px-5">
        <span className="text-[11.5px] leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <FieldLabel text="Design URL" />
      <div className="mt-[9px] flex h-[41px] w-[214px] items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="text-[10.5px] leading-[13px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-[18px] flex justify-center gap-[15px]">
        <TestButton label="Awesome" />
        <TestButton label="Prepare" />
      </div>

      <div className="mt-[46px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

const FieldLabel = ({ text }: FieldLabelProps): JSX.Element => (
  <div className="mt-[28px] flex items-center gap-[22px]">
    <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">{text}</span>
    <InfoIcon />
  </div>
);

const TestButton = ({ label }: TestButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
  >
    {label}
  </button>
);

const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[#8b9291]"
  >
    <circle cx="8" cy="8" r="4.4" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="1.7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M13 8H14.8M11.54 4.46L12.81 3.19M8 3V1.2M4.46 4.46L3.19 3.19M3 8H1.2M4.46 11.54L3.19 12.81M8 13V14.8M11.54 11.54L12.81 12.81"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const ChevronUpIcon = ({
  width,
  height,
  className,
}: ChevronIconProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={cx("shrink-0", className)}
  >
    <path
      d="M1.2 6.8L6 2L10.8 6.8"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[#a4a4a3]"
  >
    <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.1" />
    <path
      d="M8 7.2V11"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.9" r="0.9" fill="currentColor" />
  </svg>
);

interface FieldLabelProps {
  text: string;
}

interface TestButtonProps {
  label: string;
}

interface ChevronIconProps {
  width: number;
  height: number;
  className?: string;
}

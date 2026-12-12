import cx from "classix";

/**
 * Standalone component reproduced from a Figma frame, built as a pipeline
 * smoke test. Self-contained: it takes no props and holds no state, and no
 * route renders it yet.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 pt-5 pb-6"
    >
      <div className="flex items-start justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <ChevronUp color="#8b9291" />
        <span className="font-primary text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <ChevronUp color="#b2b2b1" width={12} height={8} strokeWidth={1.8} />
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px] flex flex-col gap-[11px]">
        <Field
          id="test-card-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          inputClassName="h-[36px] border border-[#A5ADAD] pl-[19px] placeholder:text-[#737470]"
        />
        <Field
          id="test-card-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          inputClassName="h-[37px] border-2 border-[#929291] pl-[20px] placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-[22px] flex items-center gap-[17px] pl-[24px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const Field = ({
  id,
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => {
  return (
    <div>
      <div className="flex items-center gap-[20px]">
        <label
          htmlFor={id}
          className="font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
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
          "mt-[12px] block w-[211px] bg-[#272822] pl-0 font-primary text-[11.5px] leading-[13.92px] text-[#b0b0b0]",
          inputClassName
        )}
      />
    </div>
  );
};

const InfoIcon = (): JSX.Element => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <circle cx="7.5" cy="7.5" r="6.6" stroke="#a4a4a3" strokeWidth="1.1" />
    <path
      d="M7.5 6.9v3.4"
      stroke="#a4a4a3"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.7" r="0.75" fill="#a4a4a3" />
  </svg>
);

const ChevronUp = ({
  color,
  width = 8,
  height = 5,
  strokeWidth = 1.2,
}: ChevronUpProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d={`M1 ${height - 1} ${width / 2} 1 ${width - 1} ${height - 1}`}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearIcon = (): JSX.Element => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
    <path
      d="M6.99 1.4a1.2 1.2 0 0 1 1.13.8l.34.95a1.2 1.2 0 0 0 1.44.72l1-.27a1.2 1.2 0 0 1 1.4.64l.01.04a1.2 1.2 0 0 1-.4 1.5l-.83.6a1.2 1.2 0 0 0 0 1.94l.83.6a1.2 1.2 0 0 1 .4 1.5l-.01.04a1.2 1.2 0 0 1-1.4.64l-1-.27a1.2 1.2 0 0 0-1.44.72l-.34.95a1.2 1.2 0 0 1-1.13.8 1.2 1.2 0 0 1-1.13-.8l-.34-.95a1.2 1.2 0 0 0-1.44-.72l-1 .27a1.2 1.2 0 0 1-1.4-.64l-.01-.04a1.2 1.2 0 0 1 .4-1.5l.83-.6a1.2 1.2 0 0 0 0-1.94l-.83-.6a1.2 1.2 0 0 1-.4-1.5l.01-.04a1.2 1.2 0 0 1 1.4-.64l1 .27a1.2 1.2 0 0 0 1.44-.72l.34-.95a1.2 1.2 0 0 1 1.13-.8Z"
      stroke="#b5b5b5"
      strokeWidth="1.1"
    />
    <circle cx="7" cy="8" r="2.2" stroke="#b5b5b5" strokeWidth="1.1" />
  </svg>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

interface ChevronUpProps {
  color: string;
  width?: number;
  height?: number;
  strokeWidth?: number;
}

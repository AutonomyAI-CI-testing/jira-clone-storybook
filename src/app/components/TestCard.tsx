import cx from "classix";

/**
 * Smoke-test component: a static reproduction of the attached Figma frame.
 *
 * The frame is a fixed dark mock, so the palette is written as literal values
 * rather than the app's semantic tokens — no token in the theme resolves to its
 * near-black surface or its orange buttons.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between px-[20px] pt-[20px]">
        <h1 className="text-[13.5px]/[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <GearIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] px-[23px]">
        <ChevronIcon width={8} height={5} />
        <span className="min-w-0 flex-1 truncate text-[11.5px]/[13.92px] text-[#8b9291]">
          From entire frame to a single element
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] px-[26px]">
        <ChevronIcon width={12} height={8} />
        <h2 className="text-[13.5px]/[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <FieldLabel label="Personal Access Token" className="mt-[28px]" />
      <FieldValue
        value="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[36px] border border-[#a5adad] pl-[19px] text-[11.5px]/[13.92px] text-[#737470]"
      />

      <FieldLabel label="Design URL" className="mt-[11px]" />
      <FieldValue
        value="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] border-2 border-[#929291] pl-[18px] text-[10.5px]/[12.71px] text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] px-[44px]">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      <h2 className="mt-[46px] px-[20px] pb-[62px] text-[13.5px]/[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

const FieldLabel = ({ label, className }: FieldLabelProps): JSX.Element => {
  return (
    <div className={cx("flex items-center gap-[20px] px-[20px]", className)}>
      <span className="text-[11.5px]/[13.92px] text-[#a4a4a3]">{label}</span>
      <InfoIcon />
    </div>
  );
};

const FieldValue = ({ value, className }: FieldValueProps): JSX.Element => {
  return (
    <div
      className={cx(
        "mx-[20px] flex w-[211px] items-center bg-[#272822]",
        className
      )}
    >
      <span className="truncate">{value}</span>
    </div>
  );
};

const ActionButton = ({ children }: ActionButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px]/[13.92px] text-[#8c8078]"
    >
      {children}
    </button>
  );
};

const GearIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0 text-[#b5b5b5]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
};

const ChevronIcon = ({ width, height }: ChevronIconProps): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[#a4a4a3]"
    >
      <path
        d={`M1 ${height - 1.2} L${width / 2} 1.2 L${width - 1} ${height - 1.2}`}
      />
    </svg>
  );
};

const InfoIcon = (): JSX.Element => {
  return (
    <svg
      aria-hidden="true"
      className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
      viewBox="0 0 15 15"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
    >
      <circle cx="7.5" cy="7.5" r="7" />
      <path d="M7.5 6.9v3.6" strokeLinecap="round" />
      <circle cx="7.5" cy="4.6" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
};

interface FieldLabelProps {
  label: string;
  className?: string;
}

interface FieldValueProps {
  value: string;
  className?: string;
}

interface ActionButtonProps {
  children: string;
}

interface ChevronIconProps {
  width: number;
  height: number;
}

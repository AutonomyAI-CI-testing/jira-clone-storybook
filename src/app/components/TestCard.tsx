import cx from "classix";

/**
 * TestCard is a static reproduction of the attached Figma frame ("UI magician
 * Agent"), built as a smoke test of the design-to-code path.
 *
 * It is deliberately self-contained: no props, no state, no data, and no import
 * from the rest of the app. The frame reproduces a third-party dark developer
 * tool, so it carries the design's own literal colours instead of the repo's
 * semantic tokens — the elevation/font vocabulary has no equivalent for this
 * dark panel. Geometry and type sizes are taken from the frame's style guide.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#000000] px-5 pb-[62px] pt-5 font-primary text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
    >
      <div className="flex items-start justify-between">
        <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </p>
        <GearIcon className="shrink-0 text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronUpIcon
          width={8}
          height={5}
          className="ml-[3px] shrink-0 text-[#8b9291]"
        />
        <p className="truncate text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <ChevronUpIcon
          width={12}
          height={8}
          className="ml-[6px] shrink-0 text-[#b2b2b1]"
        />
        <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </p>
      </div>

      <FieldLabel className="mt-[28px]" label="Personal Access Token" />
      <div className="mt-[10px] flex h-[36px] items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[#737470]">
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <FieldLabel className="mt-[13px]" label="Design URL" />
      <div className="mt-[11px] flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </div>

      <div className="mt-[23px] flex justify-center gap-[17px]">
        <PanelButton>Awesome</PanelButton>
        <PanelButton>Prepare</PanelButton>
      </div>

      <p className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

const FieldLabel = ({ label, className }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <span>{label}</span>
    <InfoIcon className="shrink-0" />
  </div>
);

const PanelButton = ({ children }: PanelButtonProps): JSX.Element => (
  <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[#8c8078]">
    {children}
  </div>
);

const ChevronUpIcon = ({
  width,
  height,
  className,
}: ChevronUpIconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width={width}
    height={height}
    viewBox={`0 0 ${width} ${height}`}
    fill="none"
    className={className}
  >
    <path
      d={`M0.5 ${height - 0.5} L${width / 2} 0.5 L${width - 0.5} ${height - 0.5}`}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width={15}
    height={15}
    viewBox="0 0 16 16"
    fill="none"
    className={className}
  >
    <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="8" cy="4.4" r="0.95" fill="currentColor" />
    <rect
      x="7.15"
      y="6.7"
      width="1.7"
      height="5.2"
      rx="0.85"
      fill="currentColor"
    />
  </svg>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    aria-hidden="true"
    focusable="false"
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M19.14 12.94c.04-.3.06-.61.06-.94s-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84a.48.48 0 0 0-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58ZM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z" />
  </svg>
);

interface FieldLabelProps {
  label: string;
  className?: string;
}

interface PanelButtonProps {
  children: string;
}

interface ChevronUpIconProps {
  width: number;
  height: number;
  className?: string;
}

interface IconProps {
  className?: string;
}

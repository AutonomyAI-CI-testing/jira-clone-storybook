/**
 * Smoke test: the "UI magician Agent" frame from the Test Page Figma file,
 * rebuilt as one self-contained component.
 *
 * Values (sizes, spacing, colours) come from the frame's exported style guide.
 * This is not product UI, so it deliberately keeps the frame's literal colours
 * and pixel sizes instead of the app's semantic tokens, and it takes no props.
 */

const FIELD_BASE_CLASS =
  "mt-3 flex w-[211px] items-center bg-[#272822] px-[17px] font-primary-bold text-[11.5px] leading-[13.92px]";

const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className="w-[254px] bg-[#1C1D17] px-5 pt-5 pb-[62px]">
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <GearIcon className="mt-px h-4 w-3.5 text-[#B5B5B5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <UpCaret className="h-[5px] w-2 text-[#8B9291]" />
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-3">
        <UpCaret className="h-2 w-3 text-[#B2B2B1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7">
        <FieldLabel icon={<InfoIcon className="h-[15px] w-[15px]" />}>
          Personal Access Token
        </FieldLabel>
        <div
          className={`${FIELD_BASE_CLASS} h-9 border-2 border-[#A5ADAD] text-[#737470]`}
        >
          figd_xxxxxxxxxxxxxxxxxx
        </div>
      </div>

      <div className="mt-3">
        <FieldLabel icon={<InfoIcon className="h-[15px] w-[15px]" />}>
          Design URL
        </FieldLabel>
        <div
          className={`${FIELD_BASE_CLASS} h-[37px] border-2 border-[#929291] text-[#71726E] text-[10.5px] leading-[12.71px]`}
        >
          https://www.figma.com/file/:
        </div>
      </div>

      <div className="mt-[22px] ml-6 flex gap-[17px]">
        <span className={BUTTON_CLASS}>Awesome</span>
        <span className={BUTTON_CLASS}>Prepare</span>
      </div>

      <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

const FieldLabel = ({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: string;
}): JSX.Element => (
  <span className="flex items-center gap-3 font-primary-bold text-[11.5px] leading-[13.92px] text-[#A4A4A3]">
    {children}
    {icon}
  </span>
);

const UpCaret = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 7l5-5 5 5" />
  </svg>
);

const GearIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="3.4" />
    <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.1 3.1l1.4 1.4M11.5 11.5l1.4 1.4M12.9 3.1l-1.4 1.4M4.5 11.5l-1.4 1.4" />
  </svg>
);

const InfoIcon = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.3"
    aria-hidden="true"
  >
    <circle cx="8" cy="8" r="6.4" />
    <path d="M8 7.2v4" strokeLinecap="round" />
    <circle cx="8" cy="4.6" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

interface IconProps {
  className?: string;
}

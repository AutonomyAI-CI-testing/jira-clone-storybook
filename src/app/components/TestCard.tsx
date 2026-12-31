/**
 * TestCard — smoke-test component.
 *
 * Renders the "UI magician Agent / Add New Design" Figma frame (254x508) as a
 * self-contained card. No props. Approximate spacing/colour/typography by
 * design: this exists to prove a component renders, not to be pixel-perfect.
 *
 * Layout is Tailwind only; the four small glyphs are inline SVG so the
 * component stays one file.
 */

type IconProps = {
  className?: string;
};

const GearIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 14 16" fill="none" className={className} aria-hidden="true">
    <circle cx="7" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="7" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
    <path
      d="M7 0.6v1.8M7 13.6v1.8M0.6 8h1.8M11.6 8h1.8M2.6 3.6l1.3 1.3M10.1 11.1l1.3 1.3M11.4 3.6l-1.3 1.3M3.9 11.1l-1.3 1.3"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const ChevronUpIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 12 8" fill="none" className={className} aria-hidden="true">
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 15 15" fill="none" className={className} aria-hidden="true">
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M7.5 6.8v4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.6" r="0.8" fill="currentColor" />
  </svg>
);

const FieldLabel = ({
  children,
  iconOffset,
}: {
  children: React.ReactNode;
  iconOffset: string;
}) => (
  <div className="flex items-center">
    <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
      {children}
    </span>
    <InfoIcon className={`h-[15px] w-[15px] text-[#a4a4a3] ${iconOffset}`} />
  </div>
);

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="relative flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1c1c1c] px-5 pt-5 font-['Inter',sans-serif]"
    >
      {/* Header: title + settings gear */}
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon className="h-4 w-3.5 text-[#b5b5b5]" />
      </div>

      {/* Collapsed row */}
      <div className="mt-[18px] flex items-center">
        <ChevronUpIcon className="ml-[3px] h-[5px] w-2 shrink-0 text-[#8b9291]" />
        <span className="ml-[9px] truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center">
        <ChevronUpIcon className="ml-[6px] h-[8px] w-3 shrink-0 text-[#b2b2b1]" />
        <span className="ml-[5px] text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Field 1 — Personal Access Token */}
      <div className="mt-[28px]">
        <FieldLabel iconOffset="ml-[26px]">Personal Access Token</FieldLabel>
        <div className="mt-[12px] flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[19px]">
          <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
            figd_xxxxxxxxxxxxxxxxxx
          </span>
        </div>
      </div>

      {/* Field 2 — Design URL */}
      <div className="mt-[11px]">
        <FieldLabel iconOffset="ml-[17px]">Design URL</FieldLabel>
        <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-[20px]">
          <span className="truncate text-[10.5px] font-semibold leading-[12.71px] text-[#71726e]">
            https://www.figma.com/file/:
          </span>
        </div>
      </div>

      {/* Button row */}
      <div className="ml-[23px] mt-[20px] flex gap-[15px]">
        <div className="flex h-10 w-[87px] items-center justify-center rounded bg-[#843a17]">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
            Awesome
          </span>
        </div>
        <div className="flex h-10 w-[87px] items-center justify-center rounded bg-[#843a17]">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
            Prepare
          </span>
        </div>
      </div>

      {/* Footer heading */}
      <span className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

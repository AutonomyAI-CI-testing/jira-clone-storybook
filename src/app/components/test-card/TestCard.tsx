/**
 * TestCard — smoke-test component built from the "UI magician Agent" Figma frame.
 *
 * Self-contained: no props, no state, no data. All layout is Tailwind utility classes and the
 * values (sizes, colours, spacing) come from the frame's style guide. Approximation is intended:
 * the frame is Inter on a dark olive/brown palette that has no equivalent in this repo's tokens.
 */

type IconProps = {
  color?: string;
};

function GearIcon({ color = "#B5B5B5" }: IconProps) {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" fill="none" aria-hidden="true">
      <g stroke={color} strokeWidth="1.3" strokeLinecap="round">
        <circle cx="7" cy="8" r="5.5" />
        <path d="M7 1.1v2M7 12.9v2M1.1 8h2M10.9 8h2M2.8 3.8l1.5 1.5M9.7 10.7l1.5 1.5M11.2 3.8L9.7 5.3M4.3 10.7l-1.5 1.5" />
      </g>
      <circle cx="7" cy="8" r="1.7" fill={color} />
    </svg>
  );
}

function ChevronIcon({ color = "#8B9291", width = 8, height = 5 }: IconProps & { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path d="M1 6.5 6 1.5l5 5" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon({ color = "#A4A4A3" }: IconProps) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="6.6" stroke={color} strokeWidth="1.1" />
      <circle cx="7.5" cy="4.7" r="0.9" fill={color} />
      <path d="M7.5 6.9v3.7" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

function Field({ value }: { value: string }) {
  return (
    <div className="mt-[12px] box-border flex h-[37px] w-[211px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
      <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">{value}</span>
    </div>
  );
}

function Button({ label }: { label: string }) {
  return (
    <div className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17]">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8C8078]">{label}</span>
    </div>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="box-border h-[508px] w-[254px] overflow-auto bg-[#1C1D17] px-[20px] pt-[20px] font-[Inter,system-ui,sans-serif] antialiased"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B5B5B5]">UI magician Agent</span>
        <GearIcon />
      </div>

      {/* Collapsed description row */}
      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <ChevronIcon />
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <ChevronIcon color="#B2B2B1" width={12} height={8} />
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B2B2B1]">Add New Design</span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px] flex items-center gap-[13px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#A4A4A3]">Personal Access Token</span>
        <InfoIcon />
      </div>
      <Field value="figd_xxxxxxxxxxxxxxxxxx" />

      {/* Design URL */}
      <div className="mt-[11px] flex items-center gap-[18px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#A3A3A2]">Design URL</span>
        <InfoIcon color="#A3A3A2" />
      </div>
      <div className="mt-[11px] box-border flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
        <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[22px] ml-[24px] flex gap-[17px]">
        <Button label="Awesome" />
        <Button label="Prepare" />
      </div>

      {/* Footer heading */}
      <div className="mt-[46px]">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B0B0B0]">Recent Breakdowns</span>
      </div>
    </div>
  );
}

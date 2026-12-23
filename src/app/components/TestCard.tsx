export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#000000] px-5 pt-5 font-primary"
    >
      {/* Title row */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearGlyph />
      </div>

      {/* Collapsible summary row */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <ChevronGlyph className="h-[5px] w-[8px] text-[#b2b2b1]" />
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[77px] flex items-center gap-[5px]">
        <ChevronGlyph className="h-[8px] w-[12px] text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px]">
        <Field
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          placeholderClassName="text-[11.5px] text-[#737470]"
          fieldClassName="border border-[#a5adad]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[11px]">
        <Field
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          placeholderClassName="text-[10.5px] text-[#71726e]"
          fieldClassName="border-2 border-[#929291]"
        />
      </div>

      {/* Actions */}
      <div className="mt-[21px] flex justify-center gap-[17px]">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Footer heading */}
      <span className="mt-[45px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const ACTIONS = ["Awesome", "Prepare"];

const Field = ({
  label,
  placeholder,
  placeholderClassName,
  fieldClassName,
}: FieldProps) => {
  return (
    <div>
      <div className="flex items-center gap-[16px]">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          {label}
        </span>
        <InfoGlyph />
      </div>
      <div
        className={`mt-[12px] flex h-[36px] w-[211px] items-center bg-[#272822] px-[19px] ${fieldClassName}`}
      >
        <span className={`truncate font-primary-bold leading-[13.92px] ${placeholderClassName}`}>
          {placeholder}
        </span>
      </div>
    </div>
  );
};

const GearGlyph = () => {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      className="shrink-0 text-[#b5b5b5]"
    >
      <circle cx="7" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M7 0.9v2M7 13.1v2M1.3 8h2M10.7 8h2M3 4l1.4 1.4M9.6 10.6 11 12M11 4 9.6 5.4M4.4 10.6 3 12"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
};

const ChevronGlyph = ({ className }: ChevronGlyphProps) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 8"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M1 6.5 6 1.5l5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const InfoGlyph = () => {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      className="shrink-0 text-[#a4a4a3]"
    >
      <circle cx="7.5" cy="7.5" r="6.7" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="7.5" cy="4.6" r="0.9" fill="currentColor" />
      <path d="M7.5 7v4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
};

interface FieldProps {
  label: string;
  placeholder: string;
  placeholderClassName: string;
  fieldClassName: string;
}

interface ChevronGlyphProps {
  className: string;
}

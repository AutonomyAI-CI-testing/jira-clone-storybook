import cx from "classix";

type FieldVariant = "token" | "url";

interface FieldStyles {
  label: string;
  input: string;
}

const FIELD_STYLES: Record<FieldVariant, FieldStyles> = {
  token: {
    label: "text-[#a4a4a3]",
    input:
      "h-[36px] border border-[#a5adad] text-[11.5px] placeholder:text-[#737470]",
  },
  url: {
    label: "text-[#a3a3a2]",
    input:
      "h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[#71726e]",
  },
};

const ACTIONS = ["Awesome", "Prepare"] as const;

interface GlyphProps {
  className?: string;
}

const GearGlyph = (): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className="h-4 w-3.5 shrink-0 text-[#b5b5b5]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const CaretUpGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 10 6"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M1 5 5 1l4 4" />
  </svg>
);

const InfoGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.2}
    aria-hidden="true"
    className={className}
  >
    <circle cx="8" cy="8" r="7" />
    <path d="M8 7.4v4" strokeLinecap="round" />
    <circle cx="8" cy="4.6" r="0.8" fill="currentColor" stroke="none" />
  </svg>
);

interface FieldProps {
  label: string;
  value: string;
  variant: FieldVariant;
}

const Field = ({ label, value, variant }: FieldProps): JSX.Element => {
  const styles = FIELD_STYLES[variant];

  return (
    <label className="block">
      <span
        className={cx(
          "flex items-center gap-[9px] text-[11.5px] leading-[14px]",
          styles.label
        )}
      >
        {label}
        <InfoGlyph className={cx("h-[15px] w-[15px] shrink-0", styles.label)} />
      </span>
      <input
        readOnly
        type="text"
        placeholder={value}
        className={cx(
          "mt-[13px] w-full bg-[#272822] px-[18px] outline-none",
          styles.input
        )}
      />
    </label>
  );
};

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-black px-5 pb-6 pt-5 font-primary text-[11.5px] leading-[14px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16px]">UI magician Agent</span>
      <GearGlyph />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <CaretUpGlyph className="h-[5px] w-[8px] shrink-0 text-[#8b9291]" />
      <span className="text-[#8b9291]">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[9px]">
      <CaretUpGlyph className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px]">
      <Field
        label="Personal Access Token"
        value="figd_xxxxxxxxxxxxxxxxxx"
        variant="token"
      />
    </div>

    <div className="mt-[9px]">
      <Field
        label="Design URL"
        value="https://www.figma.com/file/:"
        variant="url"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {ACTIONS.map((action) => (
        <button
          key={action}
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
        >
          {action}
        </button>
      ))}
    </div>

    <div className="mt-[47px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

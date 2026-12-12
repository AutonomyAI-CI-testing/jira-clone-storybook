import cx from "classix";

/**
 * Smoke test: a static reproduction of the "UI magician Agent" Figma panel
 * (the Add New Design form). It takes no props, holds no state and is not
 * wired into the app — the fields and buttons are markup, not controls.
 *
 * Colours and type sizes are the Figma frame's own values, kept as Tailwind
 * arbitrary values: this panel is not app UI, so it does not use the semantic
 * palette.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1c1c1c] px-5 pb-[62px] pt-5 font-primary-bold"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <SettingsGlyph className="h-4 w-3.5 shrink-0 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpGlyph className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[62px] flex items-center gap-[9px]">
      <ChevronUpGlyph className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <FieldLabel className="mt-3" label="Personal Access Token" />
    <FieldBox
      className="mt-3 h-9 border border-[#a5adad]"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      placeholderClassName="text-[11.5px] leading-[13.92px] text-[#737470]"
    />

    <FieldLabel className="mt-[11px]" label="Design URL" />
    <FieldBox
      className="mt-[11px] h-[37px] border-2 border-[#929291]"
      placeholder="https://www.figma.com/file/:"
      placeholderClassName="text-[10.5px] leading-[12.71px] text-[#71726e]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <PanelButton label="Awesome" />
      <PanelButton label="Prepare" />
    </div>

    <span className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldLabelProps {
  className?: string;
  label: string;
}

const FieldLabel = ({ className, label }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-3", className)}>
    <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      {label}
    </span>
    <InfoGlyph className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]" />
  </div>
);

interface FieldBoxProps {
  className?: string;
  placeholder: string;
  placeholderClassName: string;
}

const FieldBox = ({
  className,
  placeholder,
  placeholderClassName,
}: FieldBoxProps): JSX.Element => (
  <div
    className={cx(
      "flex items-center rounded-[2px] bg-[#272822] pl-[18px]",
      className
    )}
  >
    <span className={cx("truncate", placeholderClassName)}>{placeholder}</span>
  </div>
);

const PanelButton = ({ label }: { label: string }): JSX.Element => (
  <span className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]">
    {label}
  </span>
);

interface GlyphProps {
  className?: string;
}

const ChevronUpGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg viewBox="0 0 12 8" fill="none" className={className} aria-hidden="true">
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SettingsGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const InfoGlyph = ({ className }: GlyphProps): JSX.Element => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 11.2v5.6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="12" cy="7.9" r="1.1" fill="currentColor" />
  </svg>
);

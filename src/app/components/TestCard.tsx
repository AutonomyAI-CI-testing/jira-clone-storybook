interface GlyphProps {
  width: number;
  height: number;
  className?: string;
}

const SettingsGlyph = ({
  width,
  height,
  className,
}: GlyphProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoGlyph = ({ width, height, className }: GlyphProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ChevronUpGlyph = ({
  width,
  height,
  className,
}: GlyphProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M18 15l-6-6-6 6" />
  </svg>
);

const LABEL_CLASS =
  "font-primary-bold text-[11.5px] leading-[13.9px] text-[#a4a4a3]";

const FIELD_CLASS =
  "w-full bg-[#272822] font-primary-light text-[11.5px] leading-[13.9px] text-[#b5b5b5] placeholder:font-primary-light";

const BUTTON_CLASS =
  "h-[37px] w-[85px] shrink-0 rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.9px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17]"
    >
      <div className="h-[9px] w-full shrink-0 bg-[#111210]" />

      <div className="flex flex-1 flex-col px-5">
        <div className="mt-[11px] flex items-center justify-between">
          <h2 className="font-primary-bold text-[13.5px] leading-[16.3px] text-[#b5b5b5]">
            UI magician Agent
          </h2>
          <SettingsGlyph
            width={14}
            height={16}
            className="shrink-0 text-[#b5b5b5]"
          />
        </div>

        <div className="mt-[18px] flex items-center gap-[9px]">
          <ChevronUpGlyph
            width={8}
            height={5}
            className="shrink-0 text-[#8b9291]"
          />
          <p className="min-w-0 truncate font-primary-bold text-[11.5px] leading-[13.9px] text-[#8b9291]">
            From entire frame to a single component
          </p>
        </div>

        <div className="mt-[77px] flex items-center gap-[5px]">
          <ChevronUpGlyph
            width={12}
            height={8}
            className="shrink-0 text-[#b2b2b1]"
          />
          <h3 className="font-primary-bold text-[13.5px] leading-[16.3px] text-[#b2b2b1]">
            Add New Design
          </h3>
        </div>

        <div className="mt-[28px] flex items-center gap-3">
          <label htmlFor="test-card-token" className={LABEL_CLASS}>
            Personal Access Token
          </label>
          <InfoGlyph
            width={15}
            height={15}
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="test-card-token"
          name="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className={`${FIELD_CLASS} mt-3 h-9 border border-[#a5adad] px-[19px] placeholder:text-[#737470]`}
        />

        <div className="mt-[11px] flex items-center gap-3">
          <label htmlFor="test-card-url" className={LABEL_CLASS}>
            Design URL
          </label>
          <InfoGlyph
            width={15}
            height={15}
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="test-card-url"
          name="test-card-url"
          type="url"
          placeholder="https://www.figma.com/file/:"
          className={`${FIELD_CLASS} mt-[11px] h-[37px] border-2 border-[#929291] px-5 text-[10.5px] leading-[12.7px] placeholder:text-[#71726e]`}
        />

        <div className="mt-[22px] flex justify-center gap-4">
          <button type="button" className={BUTTON_CLASS}>
            Awesome
          </button>
          <button type="button" className={BUTTON_CLASS}>
            Prepare
          </button>
        </div>

        <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.3px] text-[#b0b0b0]">
          Recent Breakdowns
        </h3>
      </div>
    </div>
  );
};

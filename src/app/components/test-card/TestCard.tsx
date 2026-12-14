import cx from "classix";

const TITLE_CLASS =
  "font-primary text-[13.5px] leading-[16.34px] text-[#B5B5B5]";

const FIELD_LABEL_CLASS =
  "font-primary text-[11.5px] leading-[13.92px] text-[#A4A4A3]";

const FIELD_INPUT_CLASS = "h-9 w-[211px] bg-[#272822] px-[19px] font-primary";

const INPUT_VARIANTS = {
  token:
    "border border-[#A5ADAD] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]",
  url: "border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726E] placeholder:text-[#71726E]",
} as const;

/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Presentational only: no props, no state. The fields are read-only and the
 * buttons do nothing, because the frame shows them as placeholders.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[13.5px] leading-[16.34px] text-[#B5B5B5]"
  >
    <div className="flex items-center justify-between">
      <h2 className={TITLE_CLASS}>UI magician Agent</h2>
      <img
        src="/images/test-card/gear.png"
        alt="Settings"
        width={14}
        height={16}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <img
        src="/images/test-card/chevron-frame.png"
        alt=""
        width={8}
        height={5}
        className="shrink-0"
      />
      <span className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8B9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <img
        src="/images/test-card/chevron-add.png"
        alt=""
        width={12}
        height={8}
        className="shrink-0"
      />
      <h3 className={TITLE_CLASS}>Add New Design</h3>
    </div>

    <Field
      id="test-card-token"
      className="mt-[28px]"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      variant="token"
    />

    <Field
      id="test-card-url"
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
      variant="url"
    />

    <div className="mt-[22px] flex gap-[17px] pl-[24px]">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <h3 className={cx(TITLE_CLASS, "mt-[48px]")}>Recent Breakdowns</h3>
  </div>
);

const Field = ({
  id,
  label,
  placeholder,
  variant,
  className,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="mb-[11px] flex items-center gap-5">
      <label htmlFor={id} className={FIELD_LABEL_CLASS}>
        {label}
      </label>
      <img src="/images/test-card/info.png" alt="" width={15} height={15} />
    </div>
    <input
      id={id}
      readOnly
      placeholder={placeholder}
      className={cx(FIELD_INPUT_CLASS, INPUT_VARIANTS[variant])}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  variant: keyof typeof INPUT_VARIANTS;
  className?: string;
}

const PanelButton = ({ children }: PanelButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843A17] font-primary text-[11.5px] leading-[13.92px] text-[#8C8078]"
  >
    {children}
  </button>
);

interface PanelButtonProps {
  children: React.ReactNode;
}

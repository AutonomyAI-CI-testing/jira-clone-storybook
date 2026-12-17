const ICONS = {
  gear: "/images/test-card/gear.png",
  collapsedChevron: "/images/test-card/chevron-collapsed.png",
  sectionChevron: "/images/test-card/chevron-section.png",
  tokenInfo: "/images/test-card/info-token.png",
  urlInfo: "/images/test-card/info-url.png",
};

const FIELD_BOX_VARIANT_CLASS = {
  default: "h-9 border border-[#a5adad]",
  emphasized: "h-[37px] border-2 border-[#929291]",
};

type FieldVariant = keyof typeof FIELD_BOX_VARIANT_CLASS;

interface FieldProps {
  label: string;
  iconSrc: string;
  placeholder: string;
  variant: FieldVariant;
}

const Field = ({ label, iconSrc, placeholder, variant }: FieldProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-[14px]">
      <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <img
        src={iconSrc}
        alt=""
        width={15}
        height={15}
        className="size-[15px] shrink-0"
      />
    </div>
    <div
      className={`flex items-center bg-[#272822] px-[19px] ${FIELD_BOX_VARIANT_CLASS[variant]}`}
    >
      <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
        {placeholder}
      </span>
    </div>
  </div>
);

const BUTTON_LABELS = ["Awesome", "Prepare"];

export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <img
        src={ICONS.gear}
        alt=""
        width={14}
        height={16}
        className="h-4 w-3.5 shrink-0"
      />
    </div>

    <div className="mt-[18px] flex items-center gap-3">
      <img
        src={ICONS.collapsedChevron}
        alt=""
        width={8}
        height={5}
        className="h-[5px] w-2 shrink-0"
      />
      <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <img
        src={ICONS.sectionChevron}
        alt=""
        width={12}
        height={8}
        className="h-2 w-3 shrink-0"
      />
      <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex flex-col gap-3">
      <Field
        label="Personal Access Token"
        iconSrc={ICONS.tokenInfo}
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        variant="default"
      />
      <Field
        label="Design URL"
        iconSrc={ICONS.urlInfo}
        placeholder="https://www.figma.com/file/:"
        variant="emphasized"
      />
    </div>

    <div className="ml-6 mt-[23px] flex gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded bg-[#843A17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <div className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

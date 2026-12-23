import cx from "classix";

/**
 * Static reproduction of the attached Figma frame ("UI magician Agent"), a
 * 254x508 dark panel. It takes no props and holds no state: the frame is a
 * picture of the panel, so the fields and buttons are inert markup.
 *
 * Colours and type sizes are the design's own literal values, not the repo's
 * semantic tokens, because no token in this design system matches them.
 */
export const TestCard = (): JSX.Element => (
  <div id="testElem">
    <div className="flex w-[254px] flex-col bg-black px-5 pb-[45px] pt-5 font-primary">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img
          src={ICONS.gear.src}
          alt="Settings"
          width={ICONS.gear.width}
          height={ICONS.gear.height}
        />
      </div>

      <IconRow
        icon={ICONS.chevronUpSmall}
        label="From entire frame to a singl..."
        className="mt-[18px] gap-[9px]"
        textClassName="text-[11.5px] leading-[14px] text-[#8b9291]"
      />

      <IconRow
        icon={ICONS.chevronUp}
        label="Add New Design"
        className="mt-[75px] gap-[5px]"
        textClassName="text-[13.5px] leading-[16px] text-[#b2b2b1]"
      />

      <Field
        className="mt-[26px]"
        label="Personal Access Token"
        labelClassName="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        infoIcon={ICONS.info}
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        placeholderClassName="text-[11.5px] leading-[14px] text-[#737470]"
        boxClassName="h-[39px] border border-[#a5adad]"
      />

      <Field
        className="mt-[10px]"
        label="Design URL"
        labelClassName="text-[11.5px] leading-[14px] text-[#a3a3a2]"
        infoIcon={ICONS.info}
        placeholder="https://www.figma.com/file/:"
        placeholderClassName="text-[10.5px] leading-[13px] text-[#71726e]"
        boxClassName="h-[41px] border-2 border-[#929291]"
      />

      <div className="mt-[19px] flex gap-[15px]">
        {ACTIONS.map((action) => (
          <span
            key={action}
            className="flex h-10 w-[87px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
          >
            {action}
          </span>
        ))}
      </div>

      <span className="mt-[45px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

const IconRow = ({
  icon,
  label,
  className,
  textClassName,
}: IconRowProps): JSX.Element => (
  <div className={cx("flex items-center", className)}>
    <img src={icon.src} alt="" width={icon.width} height={icon.height} />
    <span className={cx("font-primary-bold", textClassName)}>{label}</span>
  </div>
);

const Field = ({
  className,
  label,
  labelClassName,
  infoIcon,
  placeholder,
  placeholderClassName,
  boxClassName,
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <div className="flex items-center gap-[8px]">
      <span className={cx("font-primary-bold", labelClassName)}>{label}</span>
      <img
        src={infoIcon.src}
        alt={`About ${label}`}
        width={infoIcon.width}
        height={infoIcon.height}
      />
    </div>
    <div
      className={cx(
        "mt-[9px] flex w-[214px] items-center bg-[#272822] px-[21px]",
        boxClassName
      )}
    >
      <span className={cx("font-primary-bold", placeholderClassName)}>
        {placeholder}
      </span>
    </div>
  </div>
);

interface IconSpec {
  src: string;
  width: number;
  height: number;
}

interface IconRowProps {
  icon: IconSpec;
  label: string;
  className: string;
  textClassName: string;
}

interface FieldProps {
  className: string;
  label: string;
  labelClassName: string;
  infoIcon: IconSpec;
  placeholder: string;
  placeholderClassName: string;
  boxClassName: string;
}

const ICONS = {
  gear: { src: "/images/test-card/gear.png", width: 14, height: 16 },
  info: { src: "/images/test-card/info.png", width: 15, height: 15 },
  chevronUp: { src: "/images/test-card/chevron-up.png", width: 12, height: 8 },
  chevronUpSmall: {
    src: "/images/test-card/chevron-up-small.png",
    width: 8,
    height: 5,
  },
} as const;

const ACTIONS = ["Awesome", "Prepare"] as const;

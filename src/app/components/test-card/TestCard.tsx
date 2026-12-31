import cx from "classix";

const INPUT_BASE =
  "mt-3 w-full bg-[#272822] px-[18px] text-[11.5px] leading-[13.92px] text-[#b5b5b5]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pb-16 pt-5 font-primary text-[#b5b5b5]"
    >
      {/* Title */}
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          width={14}
          height={16}
        />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-small.png"
          alt=""
          width={8}
          height={5}
        />
        <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="mt-[76px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-large.png"
          alt=""
          width={12}
          height={8}
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <FieldLabel
        label="Personal Access Token"
        iconSrc="/images/test-card/info-token.png"
        className="mt-7"
        labelClassName="text-[#a4a4a3]"
      />
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(
          INPUT_BASE,
          "h-9 border border-[#a5adad] placeholder:text-[#737470]"
        )}
      />

      {/* Design URL */}
      <FieldLabel
        label="Design URL"
        iconSrc="/images/test-card/info-url.png"
        className="mt-3"
        labelClassName="text-[#a3a3a2]"
      />
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className={cx(
          INPUT_BASE,
          "h-[37px] border-2 border-[#929291] placeholder:text-[#71726e]"
        )}
      />

      {/* Actions */}
      <div className="mt-[22px] flex justify-end gap-4">
        <ActionButton label="Awesome" />
        <ActionButton label="Prepare" />
      </div>

      {/* Section heading */}
      <p className="mt-12 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

interface FieldLabelProps {
  label: string;
  iconSrc: string;
  className: string;
  labelClassName: string;
}

const FieldLabel = ({
  label,
  iconSrc,
  className,
  labelClassName,
}: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center justify-between", className)}>
    <span className={cx("text-[11.5px] leading-[13.92px]", labelClassName)}>
      {label}
    </span>
    <img src={iconSrc} alt="More information" width={15} height={15} />
  </div>
);

interface ActionButtonProps {
  label: string;
}

const ActionButton = ({ label }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex h-[37px] w-[85px] cursor-pointer items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {label}
  </button>
);

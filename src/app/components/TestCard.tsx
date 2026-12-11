import cx from "classix";

/**
 * Smoke-test component: a static reproduction of the Figma frame
 * "UI magician Agent". Self-contained — no props, no state, no behaviour.
 *
 * The frame's palette is off-system (warm olive, not the repo's blue-grey
 * neutrals), so it goes in as arbitrary values scoped to this file rather
 * than as new design tokens.
 */
const ASSET_PATH = "/images/test-card";

const BUTTON_LABELS = ["Awesome", "Prepare"];

interface FieldProps {
  id: string;
  label: string;
  value: string;
  infoSrc: string;
  className: string;
  inputClassName: string;
}

const Field = ({
  id,
  label,
  value,
  infoSrc,
  className,
  inputClassName,
}: FieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-primary-bold text-2xs text-[#A4A4A3]">
        {label}
      </label>
      <img src={infoSrc} alt="" className="h-[15px] w-[15px]" />
    </div>
    <input
      id={id}
      defaultValue={value}
      className={cx(
        "mt-3 w-full bg-[#272822] pl-[19px] text-2xs text-[#737470]",
        inputClassName
      )}
    />
  </div>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#B5B5B5]">
        UI magician Agent
      </span>
      <img src={`${ASSET_PATH}/gear.png`} alt="" className="h-4 w-3.5" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <img
        src={`${ASSET_PATH}/chevron-row.png`}
        alt=""
        className="h-[5px] w-2"
      />
      <span className="text-2xs text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <img
        src={`${ASSET_PATH}/chevron-section.png`}
        alt=""
        className="h-2 w-3"
      />
      <span className="font-primary-bold text-xs text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-7"
      id="test-card-token"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      infoSrc={`${ASSET_PATH}/info-token.png`}
      inputClassName="h-9 border border-[#A5ADAD]"
    />

    <Field
      className="mt-[11px]"
      id="test-card-url"
      label="Design URL"
      value="https://www.figma.com/file/:"
      infoSrc={`${ASSET_PATH}/info-url.png`}
      inputClassName="h-[37px] border-2 border-[#929291]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-2xs text-[#8C8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <p className="mt-[46px] font-primary-bold text-xs text-[#B0B0B0]">
      Recent Breakdowns
    </p>
  </div>
);

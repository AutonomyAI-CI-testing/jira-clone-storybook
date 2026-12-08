import cx from "classix";
import { TbChevronUp, TbInfoCircle, TbSettings } from "react-icons/tb";

// Shared shell of the two mocked form fields; each field adds its own height,
// border weight and text size on top of it.
const inputBase =
  "w-full border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-[19px] font-primary text-[var(--Neutral600)] placeholder:text-[var(--Neutral600)]";

const buttonClass =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[var(--Orange800)] font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--Neutral400)]";

const FieldLabel = ({ label, className }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-[8px]", className)}>
    <span className="font-primary-bold text-[var(--Neutral500)]">{label}</span>
    <TbInfoCircle
      aria-hidden="true"
      className="shrink-0 text-[var(--Neutral500)]"
      size={15}
    />
  </div>
);

interface FieldLabelProps {
  label: string;
  className?: string;
}

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral0)] px-[20px] py-[20px] font-primary text-[11.5px] leading-[13.92px] text-[var(--Neutral500)]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
        UI magician Agent
      </span>
      <TbSettings
        aria-hidden="true"
        className="shrink-0 text-[var(--Neutral400)]"
        size={16}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <TbChevronUp
        aria-hidden="true"
        className="shrink-0 text-[var(--Neutral400)]"
        size={8}
      />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[62px] flex items-center gap-[5px] pl-[6px]">
      <TbChevronUp
        aria-hidden="true"
        className="shrink-0 text-[var(--Neutral400)]"
        size={12}
      />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
        Add New Design
      </span>
    </div>

    <FieldLabel className="mt-[12px]" label="Personal Access Token" />

    <input
      aria-label="Personal Access Token"
      className={cx(
        inputBase,
        "mt-[12px] h-[36px] border text-[11.5px] leading-[13.92px]"
      )}
      placeholder="figd_xxxxxxxxxxxxxxxxxxx"
      readOnly
    />

    <FieldLabel className="mt-[11px]" label="Design URL" />

    <input
      aria-label="Design URL"
      className={cx(
        inputBase,
        "mt-[11px] h-[37px] border-2 text-[10.5px] leading-[12.71px]"
      )}
      placeholder="https://www.figma.com/file/:"
      readOnly
    />

    <div className="mt-[20px] flex items-center gap-[17px] pl-[24px]">
      {["Awesome", "Prepare"].map((label) => (
        <button className={buttonClass} key={label} type="button">
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
      Recent Breakdowns
    </h2>
  </div>
);

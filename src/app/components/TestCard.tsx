import cx from "classix";

interface IconSize {
  width?: number;
  height?: number;
}

const GearIcon = (): JSX.Element => (
  <svg
    aria-hidden="true"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ width = 12, height = 8 }: IconSize): JSX.Element => (
  <svg
    aria-hidden="true"
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="8" cy="4.9" r="0.9" fill="currentColor" />
    <rect x="7.25" y="6.9" width="1.5" height="5" rx="0.75" fill="currentColor" />
  </svg>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  inputClassName?: string;
}

interface ActionButtonProps {
  label: string;
}

const ActionButton = ({ label }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
  >
    {label}
  </button>
);

const Field = ({
  id,
  label,
  placeholder,
  className = "",
  inputClassName = "",
}: FieldProps): JSX.Element => (
  <div className={cx("flex flex-col", className)}>
    <label
      htmlFor={id}
      className="flex items-center gap-2 text-[11.5px] leading-[14px] text-[#a4a4a3]"
    >
      <span>{label}</span>
      <span className="text-[#a3a3a2]">
        <InfoIcon />
      </span>
    </label>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "mt-3 h-9 w-full bg-[#272822] px-3 text-[11.5px] text-[#b5b5b5] placeholder:text-[#737470]",
        inputClassName
      )}
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
  >
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <span className="text-[#a3a3a2]">
        <GearIcon />
      </span>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[#8b9291]">
      <ChevronUpIcon width={8} height={5} />
      <span className="text-[11.5px] leading-[14px]">
        From entire frame to a singl…
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[#b2b2b1]">
      <ChevronUpIcon />
      <span className="font-primary-bold text-[13.5px] leading-[16px]">
        Add New Design
      </span>
    </div>

    <Field
      id="test-card-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[28px]"
      inputClassName="border border-[#a5adad]"
    />

    <Field
      id="test-card-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px]"
      inputClassName="border-2 border-[#929291] placeholder:text-[10.5px]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <ActionButton label="Awesome" />
      <ActionButton label="Prepare" />
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

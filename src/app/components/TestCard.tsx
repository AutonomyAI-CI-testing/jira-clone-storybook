import cx from "classix";

// Glyphs are inline SVG rather than the frame's exported PNGs, so the whole
// component stays inside this one file.
const GearIcon = (): JSX.Element => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M19.1 14.6a1.6 1.6 0 0 0 .3 1.8l.1.1a1.9 1.9 0 1 1-2.7 2.7l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a1.9 1.9 0 1 1-3.8 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a1.9 1.9 0 1 1-2.7-2.7l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3.2a1.9 1.9 0 1 1 0-3.8h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a1.9 1.9 0 1 1 2.7-2.7l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3.2a1.9 1.9 0 1 1 3.8 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a1.9 1.9 0 1 1 2.7 2.7l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1h.2a1.9 1.9 0 1 1 0 3.8h-.1a1.6 1.6 0 0 0-1.5 1Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
  </svg>
);

const CaretUp = ({ width, height }: CaretUpProps): JSX.Element => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = (): JSX.Element => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1.5" />
    <path
      d="M7.5 6.8v3.4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.4" r="0.85" fill="currentColor" />
  </svg>
);

const Field = ({
  id,
  label,
  placeholder,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-[12px]">
    <div className="flex items-center gap-[13px] text-[#a4a4a3]">
      <label htmlFor={id} className="text-[11.5px] leading-[13.92px]">
        {label}
      </label>
      <InfoIcon />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "w-full bg-[#272822] outline-none",
        "placeholder:font-semibold",
        inputClassName
      )}
    />
  </div>
);

const ActionButton = ({ children }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className={cx(
      "flex h-[37px] w-[85px] cursor-pointer items-center justify-center",
      "rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px]",
      "text-[#8c8078]"
    )}
  >
    {children}
  </button>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "flex w-[254px] flex-col bg-black px-[20px] pb-[61px] pt-[20px]",
      "font-[family-name:Inter,sans-serif] font-semibold",
      "text-[13.5px] leading-[16.34px]"
    )}
  >
    <div className="flex items-center justify-between text-[#b5b5b5]">
      <span>UI magician Agent</span>
      <GearIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <CaretUp width={8} height={5} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] text-[#b2b2b1]">
      <CaretUp width={12} height={8} />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px]">
      <Field
        id="testElem-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName={cx(
          "h-[36px] border border-[#a5adad] px-[19px]",
          "text-[11.5px] placeholder:text-[11.5px] placeholder:text-[#737470]"
        )}
      />
    </div>

    <div className="mt-[11px]">
      <Field
        id="testElem-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        inputClassName={cx(
          "h-[37px] border-2 border-[#929291] px-[20px]",
          "text-[10.5px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
        )}
      />
    </div>

    <div className="mt-[21px] flex gap-[17px] px-[24px]">
      <ActionButton>Awesome</ActionButton>
      <ActionButton>Prepare</ActionButton>
    </div>

    <span className="mt-[47px] text-[#b0b0b0]">Recent Breakdowns</span>
  </div>
);

interface CaretUpProps {
  width: number;
  height: number;
}

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

interface ActionButtonProps {
  children: string;
}

import type { ReactNode } from "react";
import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

const BUTTON_CLASSES =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078] transition-colors hover:bg-[#9a4420]";

const FieldLabel = ({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: string;
}): JSX.Element => (
  <div className="flex items-center gap-2">
    <label
      htmlFor={htmlFor}
      className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
    >
      {children}
    </label>
    <FaInfoCircle
      size={15}
      role="img"
      aria-label={`More information about ${children}`}
      className="shrink-0 text-[#a4a4a3]"
    />
  </div>
);

const Field = ({
  htmlFor,
  label,
  placeholder,
  className,
}: {
  htmlFor: string;
  label: string;
  placeholder: string;
  className: string;
}): JSX.Element => (
  <>
    <FieldLabel htmlFor={htmlFor}>{label}</FieldLabel>
    <input
      id={htmlFor}
      type="text"
      placeholder={placeholder}
      className={className}
    />
  </>
);

interface HeadingProps {
  caretSize: number;
  children: ReactNode;
}

const SectionHeading = ({ caretSize, children }: HeadingProps): JSX.Element => (
  <h2 className="flex items-center gap-[5px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
    <FaChevronUp
      size={caretSize}
      aria-hidden="true"
      className="shrink-0 text-[#b2b2b1]"
    />
    {children}
  </h2>
);

/**
 * Static replica of the "UI magician Agent" Figma frame (254x508): a settings
 * panel with a title row, two labelled fields, two actions and a heading.
 * Presentational only — it takes no props and holds no state.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-black px-5 pt-5 font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <header className="flex items-start justify-between">
      <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Settings"
        className="text-[#b5b5b5] transition-colors hover:text-white"
      >
        <FaCog size={14} aria-hidden="true" />
      </button>
    </header>

    <p className="mt-[18px] flex items-center gap-[9px] pl-[3px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <FaChevronUp
        size={8}
        aria-hidden="true"
        className="shrink-0 text-[#8b9291]"
      />
      <span className="truncate">From entire frame to a singl...</span>
    </p>

    <div className="mt-[77px] pl-[6px]">
      <SectionHeading caretSize={12}>Add New Design</SectionHeading>
    </div>

    <div className="mt-[28px]">
      <Field
        htmlFor="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <Field
        htmlFor="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-9 w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      {BUTTON_LABELS.map((label) => (
        <button key={label} type="button" className={BUTTON_CLASSES}>
          {label}
        </button>
      ))}
    </div>

    <p className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

/**
 * TestCard
 *
 * A static, self-contained reproduction of the "Add New Design" panel from the
 * Figma frame (Test Page - Simple - FOR TESTING, node 2-2). It is a smoke test
 * of the design-to-code path: it takes no props, holds no state, and no route
 * or screen renders it.
 *
 * Layout uses Tailwind utilities. The frame's colours have no equivalent in the
 * app's semantic token set, so they are carried here as arbitrary values rather
 * than added to the shared theme.
 */

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 font-primary text-[13.5px]"
    >
      {/* Header */}
      <div className="mt-5 flex items-start justify-between">
        <span className="font-primary-bold text-[#b5b5b5]">
          UI magician Agent
        </span>
        <GearIcon />
      </div>

      {/* Collapsed description */}
      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUp className="shrink-0 text-[#8b9291]" />
        <span className="text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUp className="h-[8px] w-[12px] shrink-0 text-[#b2b2b1]" />
        <span className="font-primary-bold text-[#b2b2b1]">Add New Design</span>
      </div>

      <Field
        label="Personal Access Token"
        labelClassName="text-[11.5px] text-[#a4a4a3]"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        placeholderClassName="text-[11.5px] text-[#737470]"
        inputClassName="border border-[#a5adad]"
      />

      <Field
        label="Design URL"
        labelClassName="text-[11.5px] text-[#a3a3a2]"
        placeholder="https://www.figma.com/file/:"
        placeholderClassName="text-[10.5px] text-[#71726e]"
        inputClassName="border-2 border-[#929291]"
      />

      {/* Actions — static: nothing behind them in this smoke test */}
      <div className="mt-5 flex gap-[15px]">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      <span className="mt-[46px] font-primary-bold text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

interface FieldProps {
  label: string;
  labelClassName: string;
  placeholder: string;
  placeholderClassName: string;
  inputClassName: string;
}

const Field = ({
  label,
  labelClassName,
  placeholder,
  placeholderClassName,
  inputClassName,
}: FieldProps) => (
  <>
    <div className="mt-[28px] flex items-center gap-2">
      <span className={labelClassName}>{label}</span>
      <InfoIcon />
    </div>
    <div
      className={`mt-3 flex h-9 w-[211px] items-center bg-[#272822] pl-[19px] ${inputClassName}`}
    >
      <span className={placeholderClassName}>{placeholder}</span>
    </div>
  </>
);

const ActionButton = ({ children }: { children: string }) => (
  <button
    type="button"
    className="h-10 w-[87px] rounded bg-[#843A17] text-[11.5px] text-[#8c8078]"
  >
    {children}
  </button>
);

const ChevronUp = ({ className = "" }: { className?: string }) => (
  <svg
    width="10"
    height="7"
    viewBox="0 0 10 7"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M1 6L5 2L9 6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.6" stroke="#b0b0b0" strokeWidth="1.1" />
    <path
      d="M7.5 6.6V11"
      stroke="#b0b0b0"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.3" r="0.85" fill="#b0b0b0" />
  </svg>
);

const GearIcon = () => (
  <svg
    width="14"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-[#b5b5b5]"
  >
    <circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M12 2.2v2.3M12 19.5v2.3M2.2 12h2.3M19.5 12h2.3M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

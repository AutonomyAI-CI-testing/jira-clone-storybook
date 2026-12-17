import cx from "classix";

/**
 * Throwaway smoke-test component: a static reproduction of the "UI magician
 * Agent" Figma frame. No props, no state, no handlers — it exists only to
 * prove the frame renders as a React component in this repo.
 *
 * The design is a fixed dark panel, so its colours are literals rather than
 * theme tokens: it deliberately does not re-skin with the app's themes.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] font-primary text-[#B5B5B5]"
    >
      <div className="h-[9px] w-full bg-[#0D0D0D]" />

      <div className="flex flex-col px-5 pt-[11px] pb-[62px]">
        <div className="flex items-center justify-between">
          <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
            UI magician Agent
          </span>
          <button
            type="button"
            aria-label="Settings"
            className="flex items-center justify-center text-[#B5B5B5]"
          >
            <GearIcon className="h-4 w-[14px]" />
          </button>
        </div>

        <div className="mt-[18px] flex items-center gap-2">
          <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8B9291]" />
          <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8B9291]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[77px] flex items-center gap-1.5">
          <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#B2B2B1]" />
          <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
            Add New Design
          </span>
        </div>

        <TestCardField
          id="test-card-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[28px]"
          labelClassName="text-[#A4A4A3]"
          iconClassName="text-[#A4A4A3]"
          inputClassName="border border-[#A5ADAD] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
        />

        <TestCardField
          id="test-card-design-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px]"
          labelClassName="text-[#A3A3A2]"
          iconClassName="text-[#A3A3A2]"
          inputClassName="border-2 border-[#929291] px-5 text-[10.5px] leading-[12.71px] text-[#71726E] placeholder:text-[#71726E]"
        />

        <div className="mt-[22px] flex justify-end gap-[17px]">
          {["Awesome", "Prepare"].map((label) => (
            <button
              key={label}
              type="button"
              className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8C8078]"
            >
              {label}
            </button>
          ))}
        </div>

        <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
          Recent Breakdowns
        </h2>
      </div>
    </div>
  );
}

interface TestCardFieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
  labelClassName?: string;
  iconClassName?: string;
  inputClassName?: string;
}

/** A labelled field with the design's info glyph on the label row. */
function TestCardField({
  id,
  label,
  placeholder,
  className,
  labelClassName,
  iconClassName,
  inputClassName,
}: TestCardFieldProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className={cx(
            "font-primary-bold text-[11.5px] leading-[13.92px]",
            labelClassName
          )}
        >
          {label}
        </label>
        <InfoIcon className={cx("h-[15px] w-[15px] shrink-0", iconClassName)} />
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className={cx(
          "mt-3 h-9 w-full bg-[#272822] placeholder:opacity-100",
          inputClassName
        )}
      />
    </div>
  );
}

function ChevronUpIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 8"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M1 6.5 6 1.5l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GearIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="7.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 3.6v-2.8M12 20.4v2.8M20.4 12h2.8M3.6 12h-2.8M17.94 17.94l1.98 1.98M6.06 6.06 4.08 4.08M17.94 6.06l1.98-1.98M6.06 17.94l-1.98 1.98"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InfoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="8" cy="8" r="6.6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="5.3" r="0.9" fill="currentColor" />
      <path
        d="M8 7.6v3.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

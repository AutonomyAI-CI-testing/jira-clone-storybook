import cx from "classix";

/**
 * Smoke-test card: a static reproduction of the "UI magician Agent" Figma
 * frame. It takes no props, holds no state and wires up no interaction — the
 * point is that it renders. The palette is taken from the frame itself rather
 * than the app's semantic tokens, because the frame is a standalone dark panel
 * that has no equivalent role in the theme.
 */

/** The two action buttons share every style, so they render from one list. */
const ACTIONS = ["Awesome", "Prepare"] as const;

interface ChevronUpProps {
  width: number;
  height: number;
  className?: string;
}

/** The frame's two expand chevrons are the same glyph at two sizes. */
function ChevronUp({ width, height, className }: ChevronUpProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={height}
      viewBox="0 0 12 8"
      width={width}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.4 6.6 6 2l4.6 4.6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/** The "more info" marker sitting beside both field labels. */
function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="15"
      viewBox="0 0 15 15"
      width="15"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="7.5" cy="4.9" fill="currentColor" r="0.9" />
      <path
        d="M7.5 7.2v3.3"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** The settings marker in the title row. */
function GearIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="16"
      viewBox="0 0 14 16"
      width="14"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7 1.2l1.3 1.9 2.2-.5.4 2.2 1.8 1.2-1.3 1.9 1.3 1.9-1.8 1.2-.4 2.2-2.2-.5L7 14.8l-1.3-1.9-2.2.5-.4-2.2-1.8-1.2L2.6 8 1.3 6.1l1.8-1.2.4-2.2 2.2.5L7 1.2z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.2"
      />
      <circle cx="7" cy="8" r="1.9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

interface FieldProps {
  /** The visible label, also used as the input's accessible name. */
  label: string;
  /** The frame shows placeholder text only; the input stays read-only. */
  placeholder: string;
  className?: string;
  /** Per-field border and text treatment, the only thing the two differ in. */
  inputClassName: string;
}

/** A label row with its info marker, above a read-only placeholder input. */
function Field({ label, placeholder, className, inputClassName }: FieldProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 text-[#a4a4a3]">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px]">
          {label}
        </span>
        <InfoIcon />
      </div>
      <input
        aria-label={label}
        className={cx(
          "mt-3 h-9 w-full bg-[#272822] px-3 font-primary-bold text-[11.5px] leading-[13.92px]",
          inputClassName
        )}
        placeholder={placeholder}
        readOnly
        type="text"
      />
    </div>
  );
}

export function TestCard() {
  return (
    <div
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary"
      id="testElem"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <GearIcon className="text-[#b5b5b5]" />
      </div>

      <div className="mt-4 flex items-center gap-2 text-[#8b9291]">
        <ChevronUp height={5} width={8} />
        <span className="min-w-0 truncate font-primary-bold text-[11.5px] leading-[13.92px]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2 text-[#b2b2b1]">
        <ChevronUp height={8} width={12} />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
          Add New Design
        </span>
      </div>

      <Field
        className="mt-7"
        inputClassName="border border-[#A5ADAD] text-[#737470] placeholder:text-[#737470]"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <Field
        className="mt-3"
        inputClassName="border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />

      <div className="mt-6 flex justify-end gap-4">
        {ACTIONS.map((action) => (
          <button
            className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
            key={action}
            type="button"
          >
            {action}
          </button>
        ))}
      </div>

      <h3 className="mt-12 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

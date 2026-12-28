import cx from "classix";

/**
 * Smoke-test card reproducing the "UI magician Agent" Figma frame.
 * Self-contained: no props, no state, no interactivity — the fields are
 * placeholders and the buttons are inert. Colours come from the frame itself
 * (a bespoke dark palette) rather than the app's semantic tokens, which are
 * themed for the light board surfaces.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 py-5"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <SettingsIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUpIcon className="h-[5px] w-[8px]" />
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUpIcon className="h-[8px] w-[12px]" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <Field
        className="mt-[28px]"
        id="test-card-personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        borderClassName="border-[#a5adad]"
      />

      <Field
        className="mt-3"
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        borderClassName="border-2 border-[#929291]"
      />

      <div className="mt-[22px] flex gap-4 pl-6">
        <TestCardButton>Awesome</TestCardButton>
        <TestCardButton>Prepare</TestCardButton>
      </div>

      <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
}

interface FieldProps {
  className?: string;
  id: string;
  label: string;
  placeholder: string;
  borderClassName: string;
}

function Field({
  className,
  id,
  label,
  placeholder,
  borderClassName,
}: FieldProps) {
  return (
    <div className={cx("flex flex-col gap-3", className)}>
      <div className="flex items-center gap-2">
        <label
          htmlFor={id}
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          {label}
        </label>
        <InfoIcon />
      </div>
      <input
        id={id}
        readOnly
        placeholder={placeholder}
        className={cx(
          "h-[36px] w-full bg-[#272822] px-3 font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470] focus:outline-none",
          borderClassName
        )}
      />
    </div>
  );
}

interface TestCardButtonProps {
  children: React.ReactNode;
}

function TestCardButton({ children }: TestCardButtonProps) {
  return (
    <button
      type="button"
      className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
    >
      {children}
    </button>
  );
}

interface IconProps {
  className?: string;
}

function SettingsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 14 16"
      aria-hidden="true"
      className={cx("h-4 w-[14px] shrink-0 text-[#b5b5b5]", className)}
      fill="currentColor"
    >
      <path d="M7 5.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm0 1.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
      <path d="M6.2 0h1.6l.3 1.9 1.5.6 1.6-1 1.1 1.1-1 1.6.6 1.5 1.9.3v1.6l-1.9.3-.6 1.5 1 1.6-1.1 1.1-1.6-1-1.5.6-.3 1.9H6.2l-.3-1.9-1.5-.6-1.6 1-1.1-1.1 1-1.6-.6-1.5L.2 9.2V7.6l1.9-.3.6-1.5-1-1.6 1.1-1.1 1.6 1 1.5-.6L6.2 0Zm.8 1.6-.2 1.5-2.6 1-1.3-.8-.3.3.8 1.3-1 2.6-1.5.2v.4l1.5.2 1 2.6-.8 1.3.3.3 1.3-.8 2.6 1 .2 1.5h.4l.2-1.5 2.6-1 1.3.8.3-.3-.8-1.3 1-2.6 1.5-.2v-.4l-1.5-.2-1-2.6.8-1.3-.3-.3-1.3.8-2.6-1-.2-1.5h-.4Z" />
    </svg>
  );
}

function ChevronUpIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className={cx("shrink-0 text-[#b2b2b1]", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 6.5 6 1.5l5 5" />
    </svg>
  );
}

function InfoIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 15 15"
      aria-hidden="true"
      className={cx("h-[15px] w-[15px] shrink-0 text-[#b2b2b1]", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.2}
    >
      <circle cx="7.5" cy="7.5" r="6.5" />
      <path d="M7.5 6.8v3.6" strokeLinecap="round" />
      <path d="M7.5 4.6v.9" strokeLinecap="round" />
    </svg>
  );
}

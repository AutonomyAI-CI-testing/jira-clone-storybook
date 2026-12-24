/**
 * TestCard — a static transcription of the "UI magician Agent" Figma frame.
 *
 * Deliberately self-contained: no props, no state, no data. It is a smoke test
 * of turning a Figma frame into a component, not a product surface, so nothing
 * routes to it. Spacing, colour and type follow the frame's style guide and
 * are approximate.
 */

const ChevronUpIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 12 8"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1 6.5 6 1.5l5 5"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.75"
    />
  </svg>
);

const InfoIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7.4v4.1"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.2"
    />
    <circle cx="8" cy="4.7" fill="currentColor" r="0.9" />
  </svg>
);

const SettingsIcon = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M12 2.6v2.6M12 18.8v2.6M21.4 12h-2.6M5.2 12H2.6M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8M18.6 18.6l-1.8-1.8M7.2 7.2 5.4 5.4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.6"
    />
  </svg>
);

type FieldProps = {
  id: string;
  label: string;
  labelColor: string;
  placeholder: string;
  inputClassName: string;
};

const Field = ({
  id,
  label,
  labelColor,
  placeholder,
  inputClassName,
}: FieldProps) => (
  <div>
    <div className="flex items-center gap-2">
      <label
        className={`text-[11.5px] leading-[13.92px] font-semibold ${labelColor}`}
        htmlFor={id}
      >
        {label}
      </label>
      <InfoIcon className="h-[15px] w-[15px] shrink-0 text-[#b5b5b5]" />
    </div>
    <input
      className={`mt-3 block w-[211px] bg-[#272822] text-[11.5px] outline-none ${inputClassName}`}
      id={id}
      placeholder={placeholder}
      type="text"
    />
  </div>
);

export const TestCard = () => (
  <div
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-10 font-[Inter,sans-serif]"
    id="testElem"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        aria-label="Settings"
        className="text-[#b5b5b5]"
        type="button"
      >
        <SettingsIcon className="h-4 w-4" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <ChevronUpIcon className="h-[5px] w-2 shrink-0 text-[#8b9291]" />
      <span className="min-w-0 flex-1 truncate text-[11.5px] leading-[13.92px] font-semibold text-[#8b9291]">
        From entire frame to a single screenshot
      </span>
    </div>

    <div className="mt-[72px] flex items-center gap-2">
      <ChevronUpIcon className="h-2 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] font-semibold text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex flex-col gap-[11px]">
      <Field
        id="test-card-personal-access-token"
        inputClassName="h-9 border border-[#a5adad] px-[19px] placeholder:text-[11.5px] placeholder:text-[#737470]"
        label="Personal Access Token"
        labelColor="text-[#a4a4a3]"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <Field
        id="test-card-design-url"
        inputClassName="h-[37px] border-2 border-[#929291] px-[20px] text-[10.5px] placeholder:text-[10.5px] placeholder:text-[#71726e]"
        label="Design URL"
        labelColor="text-[#a3a3a2]"
        placeholder="https://www.figma.com/file/:"
      />
    </div>

    <div className="mt-[22px] flex items-center gap-[17px]">
      <button
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] font-semibold text-[#8c8078]"
        type="button"
      >
        Awesome
      </button>
      <button
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] font-semibold text-[#8c8078]"
        type="button"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] text-[13.5px] leading-[16.34px] font-semibold text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

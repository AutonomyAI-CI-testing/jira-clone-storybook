import cx from "classix";

/**
 * A static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke test only: the component takes no props, holds no state and is not
 * wired into any route. The two fields are uncontrolled and show the frame's
 * placeholder text; the buttons have no handler.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] font-primary-bold text-[#b5b5b5]"
    >
      <div aria-hidden="true" className="h-[9px] w-full bg-black/60" />

      <div className="flex flex-col px-5 pt-[11px] pb-[62px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[13.5px] leading-[16px]">UI magician Agent</h2>
          <GearGlyph />
        </div>

        <div className="mt-[18px] flex min-w-0 items-center gap-2 text-[#8b9291]">
          <ChevronUpGlyph className="h-[5px] w-2" />
          <span className="truncate text-[11.5px] leading-[14px]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[75px] flex items-center gap-2 text-[#b2b2b1]">
          <ChevronUpGlyph className="h-2 w-3" />
          <h3 className="text-[13.5px] leading-[16px]">Add New Design</h3>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <Field
            id="figma-personal-access-token"
            label="Personal Access Token"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            inputClassName="h-9 border border-[#a5adad]"
          />
          <Field
            id="figma-design-url"
            label="Design URL"
            placeholder="https://www.figma.com/file/:"
            inputClassName="h-[37px] border-2 border-[#929291]"
          />
        </div>

        <div className="mt-[23px] flex justify-center gap-[17px]">
          <ActionButton>Awesome</ActionButton>
          <ActionButton>Prepare</ActionButton>
        </div>

        <h3 className="mt-[46px] text-[13.5px] leading-[16px] text-[#b0b0b0]">
          Recent Breakdowns
        </h3>
      </div>
    </div>
  );
};

const Field = ({ id, label, placeholder, inputClassName }: FieldProps) => {
  return (
    <div>
      <div className="mb-3 flex items-center gap-3">
        <label
          htmlFor={id}
          className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          {label}
        </label>
        <InfoGlyph />
      </div>
      <input
        id={id}
        type="text"
        placeholder={placeholder}
        className={cx(
          "w-full bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]",
          inputClassName
        )}
      />
    </div>
  );
};

const ActionButton = ({ children }: ActionButtonProps) => {
  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
    >
      {children}
    </button>
  );
};

const ChevronUpGlyph = ({ className }: GlyphProps) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx("shrink-0", className)}
    >
      <path d="M18 15 12 9l-6 6" />
    </svg>
  );
};

const InfoGlyph = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="h-[15px] w-[15px] shrink-0 text-[#b0b0b0]"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
};

const GearGlyph = () => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-[14px] shrink-0 text-[#b0b0b0]"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
    </svg>
  );
};

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  inputClassName: string;
}

interface ActionButtonProps {
  children: string;
}

interface GlyphProps {
  className: string;
}

export default TestCard;

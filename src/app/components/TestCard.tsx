import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const FIELD_CLASS =
  "h-9 w-full rounded border border-border-bold bg-background-input px-2 font-primary-bold text-2xs text-font placeholder:text-font-subtlest";

const BUTTON_CLASS =
  "h-9 min-w-[85px] rounded bg-[var(--Orange800)] px-2.5 font-primary-bold text-2xs text-white";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="dark flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-xs text-font">
          UI magician Agent
        </span>
        <FiSettings aria-hidden className="h-4 w-3.5 shrink-0 text-icon" />
      </div>

      <div className="mt-3 flex items-center gap-2">
        <FiChevronUp aria-hidden className="h-1.5 w-2 shrink-0 text-icon" />
        <span className="min-w-0 truncate font-primary-bold text-2xs text-font-subtle">
          From entire frame to a single element
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <FiChevronUp aria-hidden className="h-2 w-3 shrink-0 text-icon" />
        <span className="font-primary-bold text-xs text-font">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex flex-col gap-2.5">
        <Field
          id="test-card-token"
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
        <Field
          id="test-card-url"
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-5 flex justify-center gap-4">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <span className="mt-12 font-primary-bold text-xs text-font">
        Recent Breakdowns
      </span>
    </div>
  );
};

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => {
  return (
    <>
      <label
        htmlFor={id}
        className="flex items-center gap-2 font-primary-bold text-2xs text-font-subtle"
      >
        {label}
        <FiInfo aria-hidden className="h-[15px] w-[15px] shrink-0 text-icon" />
      </label>
      <input
        id={id}
        readOnly
        placeholder={placeholder}
        className={FIELD_CLASS}
      />
    </>
  );
};

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}

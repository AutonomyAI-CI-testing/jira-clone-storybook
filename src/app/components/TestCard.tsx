import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[var(--DarkNeutral-100)] px-5 pb-16 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-sm text-[var(--Neutral400)]">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="text-[var(--DarkNeutral600)] hover:text-[var(--Neutral400)] active:text-[var(--Neutral400)]"
      >
        <FiSettings size={18} />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-1.5 text-xs text-[var(--Neutral500)]">
      <FiChevronUp aria-hidden className="shrink-0" size={14} />
      <span className="truncate" title={SUMMARY}>
        {SUMMARY}
      </span>
    </div>

    <div className="mt-14 flex items-center gap-2 text-sm text-[var(--Neutral400)]">
      <FiChevronUp aria-hidden className="shrink-0" size={16} />
      <h3>Add New Design</h3>
    </div>

    <div className="mt-7 flex flex-col gap-3">
      {FIELDS.map((field) => (
        <Field key={field.id} {...field} />
      ))}
    </div>

    <div className="mt-8 flex justify-center gap-4">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <h2 className="mt-12 text-sm text-[var(--Neutral400)]">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({
  id,
  label,
  placeholder,
  emphasis,
}: FieldDescriptor): JSX.Element => (
  <div className="flex flex-col">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="text-xs text-[var(--DarkNeutral800)]">
        {label}
      </label>
      <button
        type="button"
        aria-label={`About ${label}`}
        className="text-[var(--DarkNeutral600)] hover:text-[var(--Neutral400)] active:text-[var(--Neutral400)]"
      >
        <FiInfo size={15} />
      </button>
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className={cx(
        "mt-1.5 w-full px-2.5 text-xs text-[var(--Neutral400)] placeholder:text-[var(--Neutral700)]",
        "bg-[var(--DarkNeutral200)]",
        emphasis
          ? "h-[41px] border-2 border-[var(--Neutral500)]"
          : "h-[39px] border border-[var(--DarkNeutral800)]"
      )}
    />
  </div>
);

const SUMMARY = "From entire frame to a single component";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[var(--Orange800)] text-xs text-[var(--DarkNeutral600)] hover:bg-[var(--Orange900)] active:bg-[var(--Orange900)]";

const FIELDS: FieldDescriptor[] = [
  {
    id: "test-card-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
    emphasis: false,
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
    emphasis: true,
  },
];

interface FieldDescriptor {
  id: string;
  label: string;
  placeholder: string;
  emphasis: boolean;
}

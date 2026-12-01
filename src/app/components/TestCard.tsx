import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] bg-[var(--DarkNeutral-100)] p-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-xs font-primary-black text-[var(--DarkNeutral800)]">
        UI magician Agent
      </h2>
      <HiOutlineCog size={16} className="shrink-0 text-[var(--DarkNeutral800)]" />
    </div>

    <p className="mt-2 flex items-center gap-2 text-2xs text-[var(--DarkNeutral600)]">
      <HiChevronUp size={12} className="shrink-0" />
      <span className="truncate">From entire frame to a singl...</span>
    </p>

    <h3 className="mt-12 flex items-center gap-2 text-xs font-primary-black text-[var(--DarkNeutral800)]">
      <HiChevronUp size={12} className="shrink-0" />
      Add New Design
    </h3>

    {FIELDS.map((field) => (
      <Field key={field.id} {...field} />
    ))}

    <div className="mt-6 flex gap-4">
      {ACTIONS.map((action) => (
        <button
          key={action}
          type="button"
          className="h-9 w-[85px] rounded bg-[var(--Orange800)] text-2xs text-[var(--DarkNeutral600)]"
        >
          {action}
        </button>
      ))}
    </div>

    <h3 className="mt-12 text-xs font-primary-black text-[var(--DarkNeutral800)]">
      Recent Breakdowns
    </h3>
  </div>
);

const Field = ({ id, label, placeholder }: FieldProps): JSX.Element => (
  <div className="mt-4">
    <label
      htmlFor={id}
      className="flex items-center gap-2 text-2xs text-[var(--DarkNeutral700)]"
    >
      {label}
      <HiOutlineInformationCircle size={15} className="shrink-0" />
    </label>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="mt-2 h-9 w-full border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-2 text-2xs text-[var(--DarkNeutral600)]"
    />
  </div>
);

const FIELDS: FieldProps[] = [
  {
    id: "test-card-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
  },
];

const ACTIONS = ["Awesome", "Prepare"];

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}

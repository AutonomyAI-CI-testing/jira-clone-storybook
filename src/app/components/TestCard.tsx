import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const actionButtonClassName =
  "w-[85px] rounded bg-[var(--Orange800)] py-2 text-2xs font-primary text-font-inverse hover:bg-[var(--Orange700)]";

interface FieldProps {
  label: string;
  placeholder: string;
}

const Field = ({ label, placeholder }: FieldProps): JSX.Element => (
  <label className="mt-4 block first:mt-6">
    <span className="flex items-center gap-2 text-2xs font-primary text-font-subtle">
      {label}
      <FiInfo className="text-icon-subtle" size={14} aria-hidden />
    </span>
    <input
      type="text"
      readOnly
      placeholder={placeholder}
      className="mt-2 w-full rounded border border-border-bold bg-elevation-surface-raised px-3 py-2 text-2xs text-font placeholder:text-font-subtlest"
    />
  </label>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark w-[254px] bg-elevation-surface-sunken p-5 font-primary-light text-font"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs font-primary">UI magician Agent</span>
      <FiSettings className="text-icon-subtle" size={16} aria-hidden />
    </div>

    <div className="mt-6 flex items-center gap-2 text-font-subtlest">
      <FiChevronUp size={12} aria-hidden />
      <span className="truncate text-2xs">From entire frame to a singl...</span>
    </div>

    <div className="mt-14 flex items-center gap-2">
      <FiChevronUp size={14} aria-hidden />
      <span className="text-xs font-primary">Add New Design</span>
    </div>

    <Field label="Personal Access Token" placeholder="figd_xxxxxxxxxxxxxxxxxx" />
    <Field label="Design URL" placeholder="https://www.figma.com/file/" />

    <div className="mt-8 flex gap-4">
      <button type="button" className={actionButtonClassName}>
        Awesome
      </button>
      <button type="button" className={actionButtonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-14 text-xs font-primary">Recent Breakdowns</h2>
  </div>
);

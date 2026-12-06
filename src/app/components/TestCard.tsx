import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const labelClass = "font-primary-light text-2xs text-font-subtle";

const inputClass =
  "mt-2 h-9 w-full rounded border border-border-bold bg-background-input px-3 font-primary-light text-2xs text-font-subtlest";

const buttonClass =
  "h-[37px] w-[85px] rounded bg-background-brand-bold font-primary text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed";

const Field = ({ id, label, value }: FieldProps) => (
  <>
    <div className="flex items-center gap-4">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <FiInfo aria-hidden size={14} className="shrink-0 text-icon-subtle" />
    </div>
    <input id={id} readOnly defaultValue={value} className={inputClass} />
  </>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-elevation-surface-sunken p-5 pb-16 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="text-xs">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className="flex h-6 w-6 items-center justify-center rounded-full text-icon hover:bg-background-neutral-hovered hover:text-icon-brand"
      >
        <FiSettings aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-3 flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="shrink-0 text-icon" />
      <span className="truncate font-primary-light text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-20">
      <div className="flex items-center gap-2">
        <FiChevronUp aria-hidden size={14} className="shrink-0 text-icon" />
        <h2 className="text-xs">Add New Design</h2>
      </div>

      <div className="mt-7">
        <Field
          id="test-card-token"
          label="Personal Access Token"
          value="figd_xxxxxxxxxxxxxxxxxx"
        />
      </div>

      <div className="mt-3">
        <Field
          id="test-card-url"
          label="Design URL"
          value="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-5 flex justify-center gap-4">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>
    </div>

    <h2 className="mt-12 text-xs">Recent Breakdowns</h2>
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  value: string;
}

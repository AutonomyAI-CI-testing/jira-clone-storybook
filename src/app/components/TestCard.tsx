import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const actionButtonClassName =
  "rounded-lg bg-background-warning px-8 py-3 font-primary-bold text-lg text-white hover:bg-background-warning-hovered active:bg-background-warning-pressed";

const fieldClassName =
  "mt-3 w-full rounded-md border border-border-bold bg-background-input px-4 py-4 font-primary-light text-lg text-font placeholder:text-font-subtlest";

const TextField = ({ id, label, placeholder }: TextFieldProps): JSX.Element => (
  <div>
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="font-primary-bold text-lg">
        {label}
      </label>
      <IoInformationCircleOutline size={24} aria-hidden />
    </div>
    <input
      id={id}
      name={id}
      type="text"
      autoComplete="off"
      placeholder={placeholder}
      className={fieldClassName}
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[508px] bg-elevation-surface-sunken px-10 py-8 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-2xl">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        title="Settings"
        className="flex h-8 w-8 items-center justify-center rounded-full text-icon hover:bg-background-brand-subtlest hover:text-icon-brand"
      >
        <IoSettingsOutline size={24} aria-hidden />
      </button>
    </div>

    <div className="mt-8 flex items-center gap-2 text-font-subtle">
      <IoChevronUpOutline size={20} aria-hidden />
      <span className="truncate font-primary-bold text-lg">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex items-center gap-3">
      <IoChevronUpOutline size={24} aria-hidden />
      <h3 className="font-primary-black text-2xl">Add New Design</h3>
    </div>

    <div className="mt-10">
      <TextField
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxx"
      />
    </div>

    <div className="mt-8">
      <TextField
        id="test-card-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/"
      />
    </div>

    <div className="mt-12 flex items-center justify-center gap-8">
      <button type="button" className={actionButtonClassName}>
        Awesome
      </button>
      <button type="button" className={actionButtonClassName}>
        Prepare
      </button>
    </div>

    <h3 className="mt-20 font-primary-black text-2xl">Recent Breakdowns</h3>
  </div>
);

interface TextFieldProps {
  id: string;
  label: string;
  placeholder: string;
}

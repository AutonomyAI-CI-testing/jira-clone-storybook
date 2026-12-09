const ASSETS_PATH = "/images/test-card";

const FIELD_LABEL_CLASS =
  "flex items-center gap-2 font-primary-bold text-xs text-font-subtle";

const FIELD_INPUT_CLASS =
  "mt-3 w-full rounded border border-border-bold bg-elevation-surface-overlay px-3 py-2 text-xs text-font placeholder:text-font-subtlest";

const ACTION_BUTTON_CLASS =
  "w-[85px] rounded bg-background-warning-bold py-2 text-xs text-font-inverse";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="dark flex w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
  >
    <div className="flex items-center justify-between gap-2">
      <span className="font-primary-bold text-sm">UI magician Agent</span>
      <img
        src={`${ASSETS_PATH}/settings.png`}
        alt="Settings"
        width={14}
        height={16}
      />
    </div>

    <div className="mt-4 flex items-center gap-3">
      <img
        src={`${ASSETS_PATH}/chevron-summary.png`}
        alt=""
        width={8}
        height={5}
      />
      <span className="truncate text-xs text-font-subtle">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-16 flex flex-col">
      <div className="flex items-center gap-3">
        <img src={`${ASSETS_PATH}/chevron.png`} alt="" width={12} height={8} />
        <span className="font-primary-bold text-sm">Add New Design</span>
      </div>

      <Field
        className="mt-7"
        id="test-card-token"
        label="Personal Access Token"
        helpIcon={`${ASSETS_PATH}/info.png`}
        helpAlt="Where to find your personal access token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />

      <Field
        className="mt-3"
        id="test-card-url"
        label="Design URL"
        helpIcon={`${ASSETS_PATH}/info-url.png`}
        helpAlt="Which design the URL should point to"
        placeholder="https://www.figma.com/file/:"
      />

      <div className="mt-5 flex justify-center gap-4">
        <button type="button" className={ACTION_BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={ACTION_BUTTON_CLASS}>
          Prepare
        </button>
      </div>
    </div>

    <span className="mt-12 font-primary-bold text-sm">Recent Breakdowns</span>
  </div>
);

const Field = ({
  id,
  label,
  helpIcon,
  helpAlt,
  placeholder,
  className,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <label htmlFor={id} className={FIELD_LABEL_CLASS}>
      {label}
      <img src={helpIcon} alt={helpAlt} width={15} height={15} />
    </label>
    <input
      id={id}
      name={id}
      type="text"
      autoComplete="off"
      placeholder={placeholder}
      className={FIELD_INPUT_CLASS}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  helpIcon: string;
  helpAlt: string;
  placeholder: string;
  className: string;
}

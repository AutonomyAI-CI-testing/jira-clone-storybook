import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

interface Field {
  id: string;
  label: string;
  value: string;
}

const FIELDS: Field[] = [
  {
    id: "test-card-access-token",
    label: "Personal Access Token",
    value: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    value: "https://www.figma.com/file/:",
  },
];

const ACTIONS = ["Awesome", "Prepare"];

const FIELD_CLASS =
  "w-full rounded border border-border-input bg-background-input px-3 py-2 text-2xs font-primary text-font-subtle hover:bg-background-input-hovered focus-visible:bg-background-input-pressed";

const ACTION_CLASS =
  "rounded bg-background-brand-bold px-5 py-2 text-2xs font-primary-bold text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] rounded bg-elevation-surface-sunken font-primary text-font shadow-sm"
    >
      <div className="h-[9px] rounded-t bg-elevation-surface-overlay" />

      <div className="flex flex-col gap-3 px-5 py-4">
        <div className="flex items-center justify-between">
          <h2 className="font-primary-bold text-xs text-font">
            UI magician Agent
          </h2>
          <button
            type="button"
            aria-label="Open settings"
            className="flex items-center justify-center rounded p-1 text-font-subtle hover:bg-background-neutral-hovered hover:text-font-brand"
          >
            <IoSettingsOutline aria-hidden className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          className="flex w-full items-center gap-2 rounded text-left"
        >
          <IoChevronUp
            aria-hidden
            className="h-2 w-2 shrink-0 text-font-subtle"
          />
          <span className="truncate font-primary text-2xs text-font-subtle">
            From entire frame to a singl...
          </span>
        </button>

        <div className="mt-14 flex items-center gap-2">
          <IoChevronUp
            aria-hidden
            className="h-3 w-3 shrink-0 text-font-subtle"
          />
          <h3 className="font-primary-bold text-xs text-font-subtle">
            Add New Design
          </h3>
        </div>

        {FIELDS.map(({ id, label, value }) => (
          <div key={id} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor={id}
                className="font-primary-bold text-2xs text-font-subtle"
              >
                {label}
              </label>
              <IoInformationCircleOutline
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-font-subtle"
              />
            </div>
            <input
              id={id}
              readOnly
              defaultValue={value}
              className={FIELD_CLASS}
            />
          </div>
        ))}

        <div className="mt-1 flex justify-end gap-4">
          {ACTIONS.map((action) => (
            <button key={action} type="button" className={ACTION_CLASS}>
              {action}
            </button>
          ))}
        </div>

        <h3 className="mt-8 font-primary-bold text-xs text-font">
          Recent Breakdowns
        </h3>
      </div>
    </div>
  );
};

export const TestCard = (): JSX.Element => (
  <div id="testElem">
    <div className="w-[254px] rounded border border-border bg-elevation-surface-overlay">
      {/* Top band */}
      <div className="h-[9px] w-full rounded-t bg-background-neutral" />

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-3">
        <span className="font-primary-bold text-xs text-font">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Settings"
          className="text-icon hover:text-icon-brand"
        >
          <SettingsGlyph />
        </button>
      </div>

      {/* Collapsed summary */}
      <div className="flex items-center gap-2 px-5 pt-3">
        <ChevronUp className="h-[5px] w-2 shrink-0 text-icon-subtle" />
        <span className="min-w-0 flex-1 truncate font-primary-light text-2xs text-font-subtlest">
          From entire frame to a singl...
        </span>
      </div>

      {/* Empty space kept from the frame */}
      <div className="mt-20" />

      {/* Add New Design */}
      <div className="flex items-center gap-2 px-5">
        <ChevronUp className="h-2 w-3 shrink-0 text-icon-subtle" />
        <span className="font-primary-bold text-xs text-font-subtle">
          Add New Design
        </span>
      </div>

      {FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-1 px-5 pt-4">
          <div className="flex items-center gap-2">
            <label
              htmlFor={field.id}
              className="font-primary-light text-2xs text-font-subtle"
            >
              {field.label}
            </label>
            <InfoGlyph />
          </div>
          <input
            id={field.id}
            name={field.id}
            type="text"
            placeholder={field.placeholder}
            className="h-9 w-full rounded border border-border bg-background-input px-2 font-primary-light text-2xs text-font placeholder:text-font-subtlest"
          />
        </div>
      ))}

      {/* Actions */}
      <div className="flex justify-center gap-4 px-5 pt-5">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            className="h-9 w-[85px] rounded bg-background-brand-bold font-primary-light text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
          >
            {action}
          </button>
        ))}
      </div>

      {/* Recent Breakdowns */}
      <div className="px-5 pb-5 pt-14">
        <span className="font-primary-bold text-xs text-font-subtle">
          Recent Breakdowns
        </span>
      </div>
    </div>
  </div>
);

const ChevronUp = ({ className }: IconProps): JSX.Element => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={className}
    focusable="false"
  >
    <path
      d="M1 6.5L6 1.5L11 6.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoGlyph = (): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className="h-[15px] w-[15px] shrink-0 text-icon-subtle"
    focusable="false"
  >
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1" />
    <path
      d="M8 7.25V11.25"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="8" cy="4.75" r="0.75" fill="currentColor" />
  </svg>
);

const SettingsGlyph = (): JSX.Element => (
  <svg
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className="h-4 w-[14px]"
    focusable="false"
  >
    <path
      d="M7 1.5a1.4 1.4 0 0 1 1.32.93l.24.72 1.05.6.75-.2a1.4 1.4 0 0 1 1.55.6l.55.96a1.4 1.4 0 0 1-.3 1.8l-.6.5v1.2l.6.5a1.4 1.4 0 0 1 .3 1.8l-.55.96a1.4 1.4 0 0 1-1.55.6l-.75-.2-1.05.6-.24.72a1.4 1.4 0 0 1-2.64 0l-.24-.72-1.05-.6-.75.2a1.4 1.4 0 0 1-1.55-.6l-.55-.96a1.4 1.4 0 0 1 .3-1.8l.6-.5V8.6l-.6-.5a1.4 1.4 0 0 1-.3-1.8l.55-.96a1.4 1.4 0 0 1 1.55-.6l.75.2 1.05-.6.24-.72A1.4 1.4 0 0 1 7 1.5Z"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="8.6" r="1.9" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);

const FIELDS: Field[] = [
  {
    id: "personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxx",
  },
  {
    id: "design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
  },
];

const ACTIONS: string[] = ["Awesome", "Prepare"];

interface Field {
  id: string;
  label: string;
  placeholder: string;
}

interface IconProps {
  className?: string;
}

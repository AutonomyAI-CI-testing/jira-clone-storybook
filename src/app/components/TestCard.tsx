/**
 * TestCard — a static reproduction of a Figma frame (a Figma-plugin style
 * panel), built as a smoke test of the design-to-component path.
 *
 * Self-contained: no props, no state, no behaviour.
 *
 * The `dark` class on the root is deliberate — the frame is a fixed dark
 * panel, and the class makes the app's semantic colour tokens resolve to
 * their dark values, so the card reads the same whatever theme is active.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="dark flex h-[508px] w-[254px] flex-col bg-elevation-surface p-5 font-primary text-font"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <GearGlyph className="h-4 w-3.5 shrink-0" />
    </div>

    {/* Collapsible description row */}
    <div className="mt-4 flex items-center gap-2">
      <ChevronUpGlyph className="h-[5px] w-2 shrink-0 text-font-subtle" />
      <span className="font-primary-bold text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <section className="mt-16 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <ChevronUpGlyph className="h-2 w-3 shrink-0 text-font-subtle" />
        <span className="font-primary-bold text-xs text-font-subtle">
          Add New Design
        </span>
      </div>

      <div className="mt-3 flex flex-col gap-3">
        <Field
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
        <Field label="Design URL" placeholder="https://www.figma.com/file/:" />
      </div>

      <div className="mt-2 flex justify-center gap-4">
        <ActionButton label="Awesome" />
        <ActionButton label="Prepare" />
      </div>
    </section>

    <h2 className="mt-12 font-primary-bold text-xs text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);

interface GlyphProps {
  className?: string;
}

const ChevronUpGlyph = ({ className }: GlyphProps) => (
  <svg
    viewBox="0 0 12 8"
    fill="none"
    aria-hidden="true"
    className={className}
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

const InfoGlyph = ({ className }: GlyphProps) => (
  <svg
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" strokeWidth="1" />
    <path
      d="M7.5 6.8V11"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="7.5" cy="4.5" r="0.85" fill="currentColor" />
  </svg>
);

const GearGlyph = ({ className }: GlyphProps) => (
  <svg
    viewBox="0 0 14 16"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="7" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.3" />
    <path
      d="M7 1.4V3.1M7 12.9V14.6M0.4 8H2.1M11.9 8H13.6M2.33 3.33L3.53 4.53M10.47 11.47L11.67 12.67M11.67 3.33L10.47 4.53M3.53 11.47L2.33 12.67"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

interface FieldProps {
  label: string;
  placeholder: string;
}

const Field = ({ label, placeholder }: FieldProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-1.5">
      <span className="font-primary-bold text-2xs text-font-subtle">
        {label}
      </span>
      <InfoGlyph className="h-[15px] w-[15px] shrink-0 text-font-subtle" />
    </div>
    <input
      readOnly
      type="text"
      aria-label={label}
      placeholder={placeholder}
      className="h-9 w-full border border-border-bold bg-background-input px-2.5 font-primary-bold text-2xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

interface ActionButtonProps {
  label: string;
}

const ActionButton = ({ label }: ActionButtonProps) => (
  <button
    type="button"
    className="h-9 w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-font-subtlest"
  >
    {label}
  </button>
);

import { useId } from "react";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

// Static rebuild of the "UI magician Agent" Figma frame. It takes no props and
// holds no behaviour: it is a smoke test that a frame can be rendered with the
// project's own design tokens.
//
// The `dark` class on the root is this project's dark theme class, so every
// colour below resolves through a semantic token instead of a literal.
export const TestCard = (): JSX.Element => {
  const fieldId = useId();

  return (
    <div
      id="testElem"
      className="dark w-[254px] bg-elevation-surface-sunken p-5 font-primary text-font"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-xs text-font-subtle">
          UI magician Agent
        </h2>
        <button
          type="button"
          aria-label="Settings"
          className="flex text-icon-subtle flex-center hover:text-icon"
        >
          <FiSettings aria-hidden size={16} />
        </button>
      </div>

      {/* Collapsed summary. The frame clips this line, so the full sentence is
          carried here and left to `truncate` to clip it. */}
      <div className="mt-4 flex items-center gap-2">
        <FiChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-icon-subtle"
        />
        <p className="truncate font-primary-bold text-2xs text-font-subtle">
          From entire frame to a single component
        </p>
      </div>

      <section className="mt-14">
        <div className="flex items-center gap-2">
          <FiChevronUp
            aria-hidden
            size={14}
            className="shrink-0 text-icon-subtle"
          />
          <h3 className="font-primary-bold text-xs text-font-subtle">
            Add New Design
          </h3>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <LabeledField
            id={`${fieldId}-token`}
            label="Personal Access Token"
            infoLabel="About the personal access token"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
          />
          <LabeledField
            id={`${fieldId}-url`}
            label="Design URL"
            infoLabel="About the design URL"
            placeholder="https://www.figma.com/file/:"
          />
        </div>

        <div className="mt-6 flex gap-3">
          <CardButton>Awesome</CardButton>
          <CardButton>Prepare</CardButton>
        </div>
      </section>

      <h3 className="mt-12 font-primary-bold text-xs text-font-subtle">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const LabeledField = ({
  id,
  label,
  infoLabel,
  placeholder,
}: LabeledFieldProps): JSX.Element => (
  <div className="flex flex-col gap-1">
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-bold text-2xs text-font-subtle"
      >
        {label}
      </label>
      <button
        type="button"
        aria-label={infoLabel}
        className="flex text-icon-subtle flex-center hover:text-icon"
      >
        <FiInfo aria-hidden size={14} />
      </button>
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className="w-full rounded border border-border-bold bg-background-input p-3 font-primary text-2xs text-font placeholder:text-font-subtlest"
    />
  </div>
);

const CardButton = ({ children }: CardButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex-1 rounded bg-background-brand-bold px-4 py-2 font-primary-bold text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
  >
    {children}
  </button>
);

interface LabeledFieldProps {
  id: string;
  label: string;
  infoLabel: string;
  placeholder: string;
}

interface CardButtonProps {
  children: string;
}

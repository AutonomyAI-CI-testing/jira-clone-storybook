import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Self-contained reproduction of the "UI magician Agent" panel from the
 * attached Figma frame. Presentational only: it takes no props, holds no state
 * and is not wired into the app.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col gap-8 bg-elevation-surface-sunken p-5 font-primary text-font"
  >
    <div className="flex items-start justify-between gap-2">
      <h2 className="font-primary-black text-xs text-font-subtle">
        UI magician Agent
      </h2>
      <FaCog aria-hidden size={16} className="shrink-0 text-icon-subtle" />
    </div>

    <div className="flex items-center gap-2">
      <FaChevronUp aria-hidden size={8} className="shrink-0 text-icon-subtle" />
      <p className="truncate font-primary-light text-2xs text-font-subtlest">
        From entire frame to a singl...
      </p>
    </div>

    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <FaChevronUp
          aria-hidden
          size={12}
          className="shrink-0 text-icon-subtle"
        />
        <h3 className="font-primary-black text-xs text-font-subtle">
          Add New Design
        </h3>
      </div>

      <TestCardField
        id="testElem-personal-access-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
      />
      <TestCardField
        id="testElem-design-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
      />

      <div className="flex items-center gap-4">
        <TestCardButton label="Awesome" />
        <TestCardButton label="Prepare" />
      </div>
    </section>

    <h3 className="font-primary-black text-xs text-font-subtle">
      Recent Breakdowns
    </h3>
  </div>
);

const TestCardField = ({
  id,
  label,
  placeholder,
}: TestCardFieldProps): JSX.Element => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="font-primary-light text-2xs text-font-subtle"
      >
        {label}
      </label>
      <FaInfoCircle
        aria-hidden
        size={15}
        className="shrink-0 text-icon-subtle"
      />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="rounded-md border border-border-bold bg-background-input p-2.5 font-primary-light text-2xs text-font placeholder:font-primary-light placeholder:text-2xs placeholder:text-font-subtlest"
    />
  </div>
);

const TestCardButton = ({ label }: TestCardButtonProps): JSX.Element => (
  <button
    type="button"
    className="rounded bg-background-brand-bold px-6 py-2 font-primary text-2xs text-font-inverse hover:bg-background-brand-bold-hovered active:bg-background-brand-bold-pressed"
  >
    {label}
  </button>
);

interface TestCardFieldProps {
  id: string;
  label: string;
  placeholder: string;
}

interface TestCardButtonProps {
  label: string;
}

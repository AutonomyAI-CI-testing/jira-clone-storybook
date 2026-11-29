import cx from "classix";
import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

const ACTIONS = ["Awesome", "Prepare"];

/**
 * Reproduction of the "UI magician Agent" panel in the attached Figma frame.
 *
 * Self-contained smoke test: it takes no props and holds no behaviour, so it
 * exists only to prove a Figma frame can be rendered as a component here.
 * Layout is Tailwind utilities over the app's semantic colour tokens, so it
 * follows whichever theme is active.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="w-[508px] bg-elevation-surface px-10 pt-10 pb-28 font-primary text-font"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-black text-xl">UI magician Agent</h1>
      <HiOutlineCog aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0" />
    </div>

    <div className="mt-8 flex items-center gap-3 text-font-subtlest">
      <HiOutlineChevronUp aria-hidden="true" className="h-5 w-5 shrink-0" />
      <span className="truncate font-primary-light text-base">
        From entire frame to a singl...
      </span>
    </div>

    <h2 className="mt-40 flex items-center gap-3 font-primary-black text-xl">
      <HiOutlineChevronUp aria-hidden="true" className="h-5 w-5 shrink-0" />
      Add New Design
    </h2>

    <Field
      id="testElem-personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
      className="mt-16"
    />
    <Field
      id="testElem-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-8"
    />

    <div className="mt-12 flex gap-9">
      {ACTIONS.map((action) => (
        <button
          key={action}
          type="button"
          className="min-w-[170px] cursor-pointer rounded-md bg-[var(--Orange700)] px-8 py-4 font-primary-bold text-lg text-white transition-colors hover:bg-[var(--Orange800)] active:bg-[var(--Orange900)]"
        >
          {action}
        </button>
      ))}
    </div>

    <h2 className="mt-24 font-primary-black text-xl text-font-subtle">
      Recent Breakdowns
    </h2>
  </div>
);

const Field = ({ id, label, placeholder, className }: FieldProps) => (
  <div className={cx("flex flex-col gap-3", className)}>
    <div className="flex items-center gap-3">
      <label htmlFor={id} className="text-base">
        {label}
      </label>
      <HiOutlineInformationCircle
        role="img"
        aria-label={`More information about ${label}`}
        className="h-5 w-5 shrink-0"
      />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className="h-16 w-full rounded border border-border bg-background-input px-3 font-primary-light text-base text-font placeholder:text-font-subtlest hover:bg-background-input-hovered focus:bg-background-input-pressed"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  className?: string;
}

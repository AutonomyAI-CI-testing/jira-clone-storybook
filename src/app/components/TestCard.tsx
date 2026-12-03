import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";
import cx from "classix";

/**
 * Static re-creation of the "UI magician Agent" panel from the attached Figma
 * frame. Smoke test only: no props, no state, nothing wired up.
 */

const SUMMARY = "From entire frame to a single component";

const FIELDS = [
  {
    id: "personal-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxxx",
  },
  {
    id: "design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/:",
  },
] as const;

const ACTIONS = ["Awesome", "Prepare"] as const;

const FIELD_CLASSES = cx(
  "h-12 w-full rounded-md border-none bg-background-input px-3 text-sm text-font",
  "outline outline-2 outline-border-input duration-200 ease-in-out",
  "placeholder:font-primary-light placeholder:text-font-subtlest",
  "hover:bg-background-input-hovered",
  "focus-visible:bg-background-input-pressed focus-visible:outline-border-brand"
);

// The rust fill has no token in the theme, and the request keeps this to one new
// file, so it stays a literal — with its own hover and pressed steps beside it.
const ACTION_CLASSES = cx(
  "rounded-lg bg-[#a53d10] px-6 py-3 font-primary-bold text-base text-white",
  "duration-200 ease-in-out",
  "hover:bg-[#8f3410] active:bg-[#7a2c0d]"
);

const SectionHeading = ({ children }: SectionHeadingProps): JSX.Element => (
  <h2 className="flex items-center gap-2 font-primary-black text-lg">
    <FaChevronUp size={14} aria-hidden="true" />
    {children}
  </h2>
);

interface SectionHeadingProps {
  children: string;
}

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[360px] flex-col gap-8 rounded-lg bg-elevation-surface-sunken p-6 text-font"
  >
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-primary-black text-lg">UI magician Agent</h2>
        <button
          type="button"
          aria-label="Settings"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-icon duration-200 ease-in-out hover:bg-background-neutral hover:text-icon-brand"
        >
          <FaCog size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="flex items-center gap-2 text-font-subtle">
        <FaChevronUp size={14} aria-hidden="true" className="shrink-0" />
        <span className="truncate text-sm">{SUMMARY}</span>
      </div>
    </div>

    <div className="flex flex-col gap-5">
      <SectionHeading>Add New Design</SectionHeading>

      {FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <label
              htmlFor={field.id}
              className="font-primary-bold text-sm text-font-subtle"
            >
              {field.label}
            </label>
            <FaInfoCircle
              size={14}
              aria-hidden="true"
              className="shrink-0 text-font-subtlest"
            />
          </div>
          <input
            id={field.id}
            name={field.id}
            type="text"
            placeholder={field.placeholder}
            className={FIELD_CLASSES}
          />
        </div>
      ))}

      <div className="flex gap-6">
        {ACTIONS.map((action) => (
          <button key={action} type="button" className={ACTION_CLASSES}>
            {action}
          </button>
        ))}
      </div>
    </div>

    <h2 className="font-primary-black text-lg">Recent Breakdowns</h2>
  </div>
);

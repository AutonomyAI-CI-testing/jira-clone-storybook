import { FiChevronUp, FiChevronsUp, FiInfo } from "react-icons/fi";
import { MdSettings } from "react-icons/md";

interface Field {
  id: string;
  label: string;
  placeholder: string;
}

const FIELDS: Field[] = [
  {
    id: "test-card-access-token",
    label: "Personal Access Token",
    placeholder: "figd_xxxxxxxxxxxxxxxxxxxx",
  },
  {
    id: "test-card-design-url",
    label: "Design URL",
    placeholder: "https://www.figma.com/file/",
  },
];

const ACTIONS = ["Awesome", "Prepare"];

/**
 * The Figma frame's action buttons are a burnt orange with no equivalent in the
 * semantic token layer (its nearest token, `--Red800`, is a visibly different
 * shade), so this one surface carries the frame's own values.
 */
const ACTION_BUTTON_CLASS =
  "h-14 min-w-[170px] rounded bg-[#b0471f] px-6 text-base text-white transition-colors hover:bg-[#9c3e1b] active:bg-[#883515]";

export const TestCard = () => (
  <div
    id="testElem"
    className="dark flex w-[508px] flex-col bg-elevation-surface px-10 pt-14 pb-16 text-font"
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-black text-xl">UI magician Agent</h2>
      <button type="button" aria-label="Settings" className="text-font">
        <MdSettings className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>

    <div className="mt-6 flex min-w-0 items-center gap-2">
      <FiChevronUp
        className="h-5 w-5 shrink-0 text-font-subtle"
        aria-hidden="true"
      />
      <span className="truncate text-sm text-font-subtle">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-24 flex items-center gap-2">
      <FiChevronsUp className="h-6 w-6 shrink-0" aria-hidden="true" />
      <h3 className="font-primary-black text-xl">Add New Design</h3>
    </div>

    <div className="mt-12 flex flex-col gap-10">
      {FIELDS.map((field) => (
        <div key={field.id} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <label htmlFor={field.id} className="text-base">
              {field.label}
            </label>
            <FiInfo className="h-5 w-5" aria-hidden="true" />
          </div>
          <input
            id={field.id}
            type="text"
            placeholder={field.placeholder}
            className="h-14 rounded border border-border-bold bg-background-input px-4 text-base placeholder:text-font-subtlest"
          />
        </div>
      ))}
    </div>

    <div className="mt-12 flex justify-center gap-9">
      {ACTIONS.map((action) => (
        <button key={action} type="button" className={ACTION_BUTTON_CLASS}>
          {action}
        </button>
      ))}
    </div>

    <h3 className="mt-28 font-primary-black text-xl">Recent Breakdowns</h3>
  </div>
);

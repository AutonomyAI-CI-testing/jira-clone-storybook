import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import { Button } from "@app/components/button";

const BUTTON_CLASS = "h-9 w-[85px] text-2xs";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-elevation-surface-sunken px-5 pb-16 pt-5 font-primary text-font"
  >
    <div className="flex items-center justify-between">
      <span className="text-xs font-primary-bold">UI magician Agent</span>
      <button
        type="button"
        aria-label="Card settings"
        className="flex cursor-pointer items-center justify-center rounded-full p-1 text-icon transition hover:bg-background-neutral"
      >
        <FiSettings size={16} />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2 text-font-subtle">
      <FiChevronUp size={8} />
      <span className="min-w-0 truncate text-2xs">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-20 flex items-center gap-2">
      <FiChevronUp size={12} />
      <span className="text-xs font-primary-bold">Add New Design</span>
    </div>

    <label className="mt-6 block">
      <span className="flex items-center gap-1 text-2xs text-font-subtlest">
        Personal Access Token
        <span
          role="img"
          aria-label="More information about the personal access token"
        >
          <FiInfo size={14} />
        </span>
      </span>
      <input
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full border border-border-bold bg-elevation-surface-overlay px-3 text-2xs text-font placeholder:text-font-subtlest"
      />
    </label>

    <label className="mt-3 block">
      <span className="flex items-center gap-1 text-2xs text-font-subtlest">
        Design URL
        <span role="img" aria-label="More information about the design URL">
          <FiInfo size={14} />
        </span>
      </span>
      <input
        type="text"
        placeholder="https://www.figma.com/file/"
        className="mt-2 h-9 w-full border-2 border-border-bold bg-elevation-surface-overlay px-3 text-2xs text-font placeholder:text-font-subtlest"
      />
    </label>

    <div className="mt-6 flex justify-end gap-4">
      <Button type="button" className={BUTTON_CLASS}>
        Awesome
      </Button>
      <Button type="button" className={BUTTON_CLASS}>
        Prepare
      </Button>
    </div>

    <div className="mt-12 text-xs font-primary-bold">Recent Breakdowns</div>
  </div>
);

import cx from "classix";
import { MdExpandLess, MdInfoOutline, MdSettings } from "react-icons/md";

const panelClass =
  "flex w-[254px] flex-col bg-elevation-surface-sunken px-5 pb-[62px] pt-5 font-primary text-font";

const fieldClass = cx(
  "mt-3 h-9 rounded bg-background-input px-3 font-primary text-2xs text-font",
  "outline outline-1 outline-border-bold placeholder:text-font-subtlest"
);

const actionClass = cx(
  "h-[37px] w-[85px] rounded font-primary-bold text-2xs text-font-inverse",
  "bg-background-warning-bold hover:bg-background-warning-bold-hovered active:bg-background-warning-bold-pressed"
);

export const TestCard = (): JSX.Element => (
  <div id="testElem" className={panelClass}>
    <div className="flex items-start justify-between">
      <span className="font-primary-bold text-sm text-font">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Open agent settings"
        className="text-font-subtle"
      >
        <MdSettings size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <MdExpandLess
        size={12}
        aria-hidden="true"
        className="shrink-0 text-font-subtlest"
      />
      <span className="truncate font-primary-bold text-2xs text-font-subtlest">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <MdExpandLess
        size={14}
        aria-hidden="true"
        className="shrink-0 text-font-subtle"
      />
      <span className="font-primary-bold text-sm text-font-subtle">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-2">
      <label
        htmlFor="test-card-token"
        className="font-primary-bold text-2xs text-font-subtle"
      >
        Personal Access Token
      </label>
      <MdInfoOutline
        size={15}
        aria-hidden="true"
        className="text-font-subtle"
      />
    </div>
    <input
      id="test-card-token"
      name="token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={fieldClass}
    />

    <div className="mt-[11px] flex items-center gap-2">
      <label
        htmlFor="test-card-design-url"
        className="font-primary-bold text-2xs text-font-subtle"
      >
        Design URL
      </label>
      <MdInfoOutline
        size={15}
        aria-hidden="true"
        className="text-font-subtle"
      />
    </div>
    <input
      id="test-card-design-url"
      name="designUrl"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className={fieldClass}
    />

    <div className="mt-[23px] flex justify-center gap-[17px]">
      <button type="button" className={actionClass}>
        Awesome
      </button>
      <button type="button" className={actionClass}>
        Prepare
      </button>
    </div>

    <h2 className="mt-[46px] font-primary-bold text-sm text-font">
      Recent Breakdowns
    </h2>
  </div>
);

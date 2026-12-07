import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const settingsButtonClass = cx(
  "flex h-[30px] w-[30px] items-center justify-center rounded-full",
  "border-none bg-transparent p-0 text-[30px] text-[var(--DarkNeutral1100)]"
);

const infoButtonClass = cx(
  "flex h-[22px] w-[22px] items-center justify-center rounded-full",
  "border-none bg-transparent p-0 text-[22px] text-[var(--DarkNeutral1000)]"
);

const labelClass = "font-primary text-[19px] text-[var(--DarkNeutral1000)]";

const fieldClass = cx(
  "h-[71px] w-full rounded border-2 border-[var(--DarkNeutral700)]",
  "bg-[var(--DarkNeutral250)] px-[38px] font-primary text-[19px]",
  "text-[var(--DarkNeutral1100)] placeholder:text-[var(--DarkNeutral700)]"
);

const actionButtonClass = cx(
  "h-[72px] w-[168px] rounded-md border-none bg-[var(--Orange700)]",
  "font-primary text-[18px] text-[var(--DarkNeutral1100)]",
  "hover:bg-[var(--Orange800)]"
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className={cx(
      "w-[508px] bg-[var(--DarkNeutral100)] px-[41px] pb-[60px] pt-[42px]",
      "font-primary text-[19px] text-[var(--DarkNeutral1100)]"
    )}
  >
    <div className="flex items-center justify-between">
      <h2 className="font-primary-bold text-[22px]">UI magician Agent</h2>
      <button
        type="button"
        aria-label="Settings"
        className={settingsButtonClass}
      >
        <FiSettings aria-hidden="true" />
      </button>
    </div>

    <div className="mt-[37px] flex items-center gap-3 text-[17px] text-[var(--DarkNeutral700)]">
      <FiChevronUp aria-hidden="true" size={20} />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    {/* The frame leaves this band empty between the summary row and the form. */}
    <div className="h-[157px]" />

    <div className="flex items-center gap-3">
      <FiChevronUp aria-hidden="true" size={26} />
      <h3 className="font-primary-bold text-[24px] text-[var(--DarkNeutral1000)]">
        Add New Design
      </h3>
    </div>

    <div className="mt-[58px]">
      <div className="mb-[27px] flex items-center gap-3">
        <label htmlFor="test-card-token" className={labelClass}>
          Personal Access Token
        </label>
        <button
          type="button"
          aria-label="About the personal access token"
          className={infoButtonClass}
        >
          <FiInfo aria-hidden="true" />
        </button>
      </div>
      <input
        id="test-card-token"
        type="text"
        className={fieldClass}
        placeholder="figd_xxxxxxxxxxxxxxxxxxx"
      />
    </div>

    <div className="mt-[27px]">
      <div className="mb-[26px] flex items-center gap-3">
        <label htmlFor="test-card-url" className={labelClass}>
          Design URL
        </label>
        <button
          type="button"
          aria-label="About the design URL"
          className={infoButtonClass}
        >
          <FiInfo aria-hidden="true" />
        </button>
      </div>
      <input
        id="test-card-url"
        type="text"
        className={fieldClass}
        placeholder="https://www.figma.com/file/"
      />
    </div>

    <div className="mt-[52px] flex gap-[37px] pl-[50px]">
      <button type="button" className={actionButtonClass}>
        Awesome
      </button>
      <button type="button" className={actionButtonClass}>
        Prepare
      </button>
    </div>

    <h3 className="mt-[98px] font-primary-bold text-[25px]">
      Recent Breakdowns
    </h3>
  </div>
);

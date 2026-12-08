import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

const actionButtonClassName =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-2xs font-primary-bold text-[#8c8078] hover:opacity-90";

const fieldClassName =
  "mt-3 h-9 w-full bg-[#272822] px-2 text-2xs text-[#b5b5b5]";

/**
 * Standalone reproduction of the "UI magician Agent" Figma frame.
 * Self-contained: takes no props and is not wired into any route.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black px-5 pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="flex h-4 w-4 items-center justify-center text-[#b5b5b5] hover:text-white"
      >
        <FaCog size={14} aria-hidden="true" />
      </button>
    </div>

    <button
      type="button"
      className="mt-[18px] flex items-center gap-2 text-[#8b9291] hover:text-[#b5b5b5]"
    >
      <FaChevronUp className="h-[5px] w-2" aria-hidden="true" />
      <span className="text-2xs">From entire frame to a singl...</span>
    </button>

    <div className="mt-20 flex items-center gap-1.5">
      <FaChevronUp className="h-2 w-3 text-[#b2b2b1]" aria-hidden="true" />
      <span className="font-primary-bold text-xs text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <label
      htmlFor="test-card-personal-access-token"
      className="mt-7 flex items-center gap-3 text-2xs text-[#a4a4a3]"
    >
      Personal Access Token
      <FaInfoCircle className="h-[15px] w-[15px]" aria-hidden="true" />
    </label>
    <input
      id="test-card-personal-access-token"
      name="personalAccessToken"
      autoComplete="off"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={`${fieldClassName} border border-[#a5adad] placeholder:text-[#737470]`}
    />

    <label
      htmlFor="test-card-design-url"
      className="mt-3 flex items-center gap-3 text-2xs text-[#a3a3a2]"
    >
      Design URL
      <FaInfoCircle className="h-[15px] w-[15px]" aria-hidden="true" />
    </label>
    <input
      id="test-card-design-url"
      name="designUrl"
      type="url"
      autoComplete="off"
      placeholder="https://www.figma.com/file/:"
      className={`${fieldClassName} border-2 border-[#929291] placeholder:text-[#71726e]`}
    />

    <div className="mt-[22px] flex justify-center gap-4">
      <button type="button" className={actionButtonClassName}>
        Awesome
      </button>
      <button type="button" className={actionButtonClassName}>
        Prepare
      </button>
    </div>

    <p className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

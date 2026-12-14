import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame. Self-contained and prop-less: this is a smoke test of the design-to-code
 * path, not production UI. Nothing here is interactive, and it is not wired into
 * the app's routes, stores or theme.
 *
 * The frame is a 254x508 dark panel whose palette (near-black olive, warm brown
 * buttons) has no counterpart in this app's theme tokens, so the values below are
 * the design's own literals rather than semantic tokens.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5 font-primary-bold"
    >
      {/* Title */}
      <div className="flex items-start justify-between">
        <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </h1>
        <IoSettingsOutline
          aria-hidden="true"
          size={16}
          className="shrink-0 text-[#b5b5b5]"
        />
      </div>

      {/* Collapsible description line */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <IoChevronUp
          aria-hidden="true"
          size={10}
          className="shrink-0 text-[#8b9291]"
        />
        <p className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      {/* Add New Design */}
      <div className="mt-[77px] flex items-center gap-[5px]">
        <IoChevronUp
          aria-hidden="true"
          size={12}
          className="shrink-0 text-[#b2b2b1]"
        />
        <h2 className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      {/* Personal Access Token */}
      <div className="mt-[28px]">
        <div className="flex items-center gap-[7px]">
          <label
            htmlFor="testElem-personal-access-token"
            className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <IoInformationCircleOutline
            aria-hidden="true"
            size={15}
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="testElem-personal-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[12px] h-9 w-full border border-[#a5adad] bg-[#272822] pl-[18px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
        />
      </div>

      {/* Design URL */}
      <div className="mt-[11px]">
        <div className="flex items-center gap-[7px]">
          <label
            htmlFor="testElem-design-url"
            className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
          >
            Design URL
          </label>
          <IoInformationCircleOutline
            aria-hidden="true"
            size={15}
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="testElem-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
        />
      </div>

      {/* Actions */}
      <div className="mt-[21px] flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      {/* Recent Breakdowns */}
      <p className="mt-[48px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * TestCard — a self-contained, presentational reproduction of the
 * "UI magician Agent" panel from the Figma smoke-test frame.
 *
 * It takes no props and holds no state: nothing imports it yet, and the two
 * buttons and two inputs are inert on purpose. The panel's colours are the
 * design's literal values because the repo's semantic colour tokens describe a
 * light system with no match for this warm dark palette.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-auto bg-black px-5 py-5 font-primary"
    >
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-xs text-[#b5b5b5]">UI magician Agent</h1>
        <button
          type="button"
          aria-label="Settings"
          className="shrink-0 text-[#b5b5b5]"
        >
          <FiSettings size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <FiChevronUp
          size={12}
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
        />
        <span className="text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-2">
        <FiChevronUp
          size={12}
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
        />
        <h2 className="text-xs text-[#b2b2b1]">Add New Design</h2>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
            Personal Access Token
          </label>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          id="test-card-token"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="h-9 w-[211px] border border-[#a5adad] bg-[#272822] px-2.5 font-primary-light text-2xs text-[#737470] placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <label htmlFor="test-card-url" className="text-2xs text-[#a3a3a2]">
            Design URL
          </label>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          id="test-card-url"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="https://www.figma.com/file/:"
          className="h-9 w-[211px] border-2 border-[#929291] bg-[#272822] px-2.5 font-primary-light text-2xs text-[#71726e] placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-5 flex gap-4 pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] shrink-0 rounded bg-[#843a17] text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-10 text-xs text-[#b0b0b0]">Recent Breakdowns</h2>
    </div>
  );
};

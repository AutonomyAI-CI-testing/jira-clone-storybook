import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test component: reproduces the "UI magician Agent" panel of the
 * reference design. Self-contained on purpose — no props, no state, and the
 * palette is painted inline so the render never depends on the active theme.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-full max-w-[508px] bg-[#1c1c1c] px-10 py-8 font-primary text-[#d0d0d0]"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xl text-[#e6e6e6]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Open agent settings"
        className="text-[#b8b8b8] transition-colors hover:text-[#e6e6e6]"
      >
        <FiSettings size={24} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-8 flex items-center gap-2">
      <FiChevronUp
        size={18}
        className="shrink-0 text-[#c8c8c8]"
        aria-hidden="true"
      />
      <span className="min-w-0 truncate text-[15px] text-[#c8c8c8]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-14 flex items-center gap-2">
      <FiChevronUp
        size={20}
        className="shrink-0 text-[#f0f0f0]"
        aria-hidden="true"
      />
      <h2 className="font-primary-bold text-[22px] text-[#f0f0f0]">
        Add New Design
      </h2>
    </div>

    <div className="mt-7 space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-personal-access-token"
            className="text-base text-[#d0d0d0]"
          >
            Personal Access Token
          </label>
          <FiInfo
            size={20}
            className="shrink-0 text-[#c8c8c8]"
            aria-hidden="true"
          />
        </div>
        <input
          id="test-card-personal-access-token"
          name="personalAccessToken"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 w-full rounded-md border border-[#7d7d7d] bg-[#2b2b2b] px-4 py-4 text-[15px] text-[#e6e6e6] placeholder:text-[#8f8f8f]"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <label
            htmlFor="test-card-design-url"
            className="text-base text-[#d0d0d0]"
          >
            Design URL
          </label>
          <FiInfo
            size={20}
            className="shrink-0 text-[#c8c8c8]"
            aria-hidden="true"
          />
        </div>
        <input
          id="test-card-design-url"
          name="designUrl"
          type="text"
          placeholder="https://www.figma.com/file/"
          className="mt-3 w-full rounded-md border border-[#7d7d7d] bg-[#2b2b2b] px-4 py-4 text-[15px] text-[#e6e6e6] placeholder:text-[#8f8f8f]"
        />
      </div>
    </div>

    <div className="mt-10 flex gap-9">
      <button
        type="button"
        className="w-[170px] rounded-lg bg-[#a04a1e] py-5 text-[17px] text-[#d8d8d8] transition-colors hover:bg-[#b8562a] active:bg-[#8f4119]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="w-[170px] rounded-lg bg-[#a04a1e] py-5 text-[17px] text-[#d8d8d8] transition-colors hover:bg-[#b8562a] active:bg-[#8f4119]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-16 font-primary-bold text-[22px] text-[#f0f0f0]">
      Recent Breakdowns
    </h2>
  </div>
);

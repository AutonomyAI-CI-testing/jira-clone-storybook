import {
  HiOutlineChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

/**
 * A single self-contained reproduction of the Figma frame
 * "Test Page - Simple (FOR TESTING)" (node 2:2).
 *
 * Smoke test only: spacing, type and colour are approximations read from the
 * frame image. The frame's palette belongs to that tool's own UI and has no
 * match among this repo's semantic tokens, so the values below are written as
 * literals rather than as token classes.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[508px] bg-[#1d1d1d] px-10 py-10 font-primary text-[#d5d5d5]"
  >
    <header className="flex items-start justify-between">
      <h1 className="font-primary-bold text-[26px] leading-none">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Agent settings"
        className="cursor-pointer text-[#d5d5d5] duration-100 hover:opacity-70"
      >
        <HiOutlineCog size={30} aria-hidden="true" />
      </button>
    </header>

    <div className="mt-8 flex items-center gap-3 text-[#8f8f8f]">
      <HiOutlineChevronUp size={22} aria-hidden="true" />
      <span className="text-[22px]">From entire frame to a singl...</span>
    </div>

    <section className="mt-24">
      <h2 className="flex items-center gap-3 font-primary-bold text-[26px] leading-none">
        <HiOutlineChevronUp size={24} aria-hidden="true" />
        Add New Design
      </h2>

      <div className="mt-10">
        <label
          htmlFor="test-card-access-token"
          className="flex items-center gap-3 text-[22px]"
        >
          Personal Access Token
          <HiOutlineInformationCircle
            size={26}
            aria-hidden="true"
            className="text-[#8f8f8f]"
          />
        </label>
        <input
          id="test-card-access-token"
          name="test-card-access-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
          className="mt-3 h-[70px] w-full rounded border-2 border-[#8f8f8f] bg-[#2b2b2b] px-10 text-[22px] text-[#d5d5d5] placeholder:text-[#8f8f8f]"
        />
      </div>

      <div className="mt-8">
        <label
          htmlFor="test-card-design-url"
          className="flex items-center gap-3 text-[22px]"
        >
          Design URL
          <HiOutlineInformationCircle
            size={26}
            aria-hidden="true"
            className="text-[#8f8f8f]"
          />
        </label>
        <input
          id="test-card-design-url"
          name="test-card-design-url"
          type="url"
          placeholder="https://www.figma.com/file/"
          className="mt-3 h-[70px] w-full rounded border-2 border-[#8f8f8f] bg-[#2b2b2b] px-10 text-[22px] text-[#d5d5d5] placeholder:text-[#8f8f8f]"
        />
      </div>

      <div className="mt-12 flex gap-9">
        <button
          type="button"
          className="h-[80px] w-[168px] cursor-pointer rounded-md bg-[#a8481d] text-[22px] text-[#c9c9c9] duration-100 hover:opacity-90"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[80px] w-[170px] cursor-pointer rounded-md bg-[#a8481d] text-[22px] text-[#c9c9c9] duration-100 hover:opacity-90"
        >
          Prepare
        </button>
      </div>
    </section>

    <h2 className="mt-20 font-primary-bold text-[26px] leading-none">
      Recent Breakdowns
    </h2>
  </div>
);

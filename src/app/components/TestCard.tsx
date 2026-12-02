import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static rendering of the "UI magician Agent" Figma frame.
 *
 * Smoke-test component: it takes no props and holds no state. The frame's dark
 * panel and rust action buttons have no equivalent in this repo's semantic token
 * layer (whose Tailwind config replaces the default palette), so those hues are
 * written as Tailwind arbitrary values read off the frame. Type families,
 * radii and spacing stay on the repo's own scale.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[508px] max-w-full bg-[#1b1b1b] px-7 py-7 font-primary text-[#e8e8e8]"
    >
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-primary-bold text-xl leading-7 text-[#e8e8e8]">
          UI magician Agent
        </h1>
        <FiSettings
          className="mt-0.5 shrink-0 text-2xl text-[#bdbdbd]"
          aria-hidden="true"
        />
      </div>

      <div className="mt-6 flex items-center gap-3">
        <FiChevronUp
          className="shrink-0 text-lg text-[#bdbdbd]"
          aria-hidden="true"
        />
        <p className="truncate font-primary-light text-base leading-6 text-[#9a9a9a]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-14 flex items-center gap-3">
        <FiChevronUp
          className="shrink-0 text-xl text-[#d0d0d0]"
          aria-hidden="true"
        />
        <h2 className="font-primary-bold text-2xl leading-8 text-[#e8e8e8]">
          Add New Design
        </h2>
      </div>

      <div className="mt-8">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-access-token"
            className="font-primary-light text-base leading-6 text-[#dcdcdc]"
          >
            Personal Access Token
          </label>
          <FiInfo
            className="shrink-0 text-lg text-[#c9c9c9]"
            aria-hidden="true"
          />
        </div>
        <input
          id="testElem-access-token"
          name="accessToken"
          type="text"
          autoComplete="off"
          spellCheck={false}
          placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
          className="mt-3 w-full rounded border border-[#6b6b6b] bg-[#242424] px-4 py-3 font-primary-light text-base text-[#e8e8e8] placeholder:text-[#8a8a8a] focus-visible:border-[#a0a0a0] focus-visible:outline-none"
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-design-url"
            className="font-primary-light text-base leading-6 text-[#dcdcdc]"
          >
            Design URL
          </label>
          <FiInfo
            className="shrink-0 text-lg text-[#c9c9c9]"
            aria-hidden="true"
          />
        </div>
        <input
          id="testElem-design-url"
          name="designUrl"
          type="url"
          autoComplete="off"
          spellCheck={false}
          placeholder="https://www.figma.com/file/"
          className="mt-3 w-full rounded border border-[#6b6b6b] bg-[#242424] px-4 py-3 font-primary-light text-base text-[#e8e8e8] placeholder:text-[#8a8a8a] focus-visible:border-[#a0a0a0] focus-visible:outline-none"
        />
      </div>

      <div className="mt-8 flex items-center gap-8">
        <button
          type="button"
          className="rounded-md bg-[#9c3d1c] px-9 py-3.5 font-primary text-base text-[#b39082]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="rounded-md bg-[#9c3d1c] px-9 py-3.5 font-primary text-base text-[#b39082]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-16 font-primary-bold text-2xl leading-8 text-[#e8e8e8]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

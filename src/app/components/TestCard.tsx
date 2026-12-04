import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static recreation of the "UI magician Agent" panel from the attached Figma
 * frame. It exists as a build-to-preview smoke test, so it takes no props,
 * reads no data, and nothing in the app renders it. Colours and sizes are the
 * frame's own values rather than the repo's semantic tokens, because the frame
 * is a dark/rust panel with a rust accent and the tokens resolve to the Jira
 * clone's blue skins.
 */

const inputClassName =
  "mt-5 w-full rounded-[4px] border border-[#4a4a4a] bg-[#262626] px-5 py-4 text-[20px] text-[#e8e8e8] placeholder:text-[#7a7a7a]";

const buttonClassName =
  "rounded-[8px] bg-[#a03d17] px-8 py-5 text-[20px] text-[#a8a8a8] hover:bg-[#b8451c] active:bg-[#8a3413]";

export const TestCard = () => (
  <div
    id="testElem"
    className="w-[508px] rounded-[12px] bg-[#1c1c1c] px-10 py-11 text-[#e8e8e8]"
  >
    <div className="flex items-start justify-between">
      <h1 className="font-primary-bold text-[26px] leading-none">
        UI magician Agent
      </h1>
      <FiSettings
        size={28}
        aria-hidden
        className="mt-1 shrink-0 text-[#c9c9c9]"
      />
    </div>

    <div className="mt-12 flex items-center gap-2.5 text-[#9a9a9a]">
      <FiChevronUp size={22} aria-hidden className="shrink-0" />
      <span className="min-w-0 truncate text-[22px]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-24 flex items-center gap-2.5">
      <FiChevronUp size={26} aria-hidden className="shrink-0" />
      <h2 className="font-primary-bold text-[24px]">Add New Design</h2>
    </div>

    <div className="mt-10">
      <div className="flex items-center gap-3">
        <label htmlFor="testElem-token" className="text-[20px] text-[#b0b0b0]">
          Personal Access Token
        </label>
        <FiInfo size={22} aria-hidden className="shrink-0 text-[#c9c9c9]" />
      </div>
      <input
        id="testElem-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        className={inputClassName}
      />
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-3">
        <label htmlFor="testElem-url" className="text-[20px] text-[#b0b0b0]">
          Design URL
        </label>
        <FiInfo size={22} aria-hidden className="shrink-0 text-[#c9c9c9]" />
      </div>
      <input
        id="testElem-url"
        type="text"
        placeholder="https://www.figma.com/file/"
        className={inputClassName}
      />
    </div>

    <div className="mt-10 flex gap-4">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-24 font-primary-bold text-[22px]">Recent Breakdowns</h2>
  </div>
);

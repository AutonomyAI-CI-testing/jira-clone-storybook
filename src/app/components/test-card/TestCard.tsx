import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke test: a static rendering of the "UI magician Agent" Figma frame
 * (254x508). Deliberately self-contained — no props, no app state and no
 * context — so it can be dropped anywhere and rendered on its own.
 *
 * The panel paints its own palette, which sits outside this app's token
 * vocabulary, so the Figma's values are used as-is. Nothing here is wired up:
 * the fields are plain inputs and the buttons have no action, because the
 * design shows no behaviour.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#B5B5B5]">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="cursor-pointer text-[#B5B5B5]"
      >
        <FiSettings size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <FiChevronUp size={10} aria-hidden className="shrink-0 text-[#8B9291]" />
      <span className="font-primary-light text-2xs text-[#8B9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px]">
      <FiChevronUp size={12} aria-hidden className="shrink-0 text-[#B2B2B1]" />
      <span className="font-primary-bold text-xs text-[#B2B2B1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[10px]">
      <span className="font-primary-light text-2xs text-[#A4A4A3]">
        Personal Access Token
      </span>
      <FiInfo size={15} aria-hidden className="shrink-0 text-[#A4A4A3]" />
    </div>

    <input
      type="text"
      name="personal-access-token"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full rounded-none border border-[#A5ADAD] bg-[#272822] px-5 font-primary-light text-2xs text-[#B5B5B5] outline-none placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-[10px]">
      <span className="font-primary-light text-2xs text-[#A3A3A2]">
        Design URL
      </span>
      <FiInfo size={15} aria-hidden className="shrink-0 text-[#A3A3A2]" />
    </div>

    <input
      type="text"
      name="design-url"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/"
      className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-5 font-primary-light text-2xs text-[#B5B5B5] outline-none placeholder:text-[#71726E]"
    />

    <div className="mt-[22px] flex justify-center gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <span className="mt-[47px] font-primary-bold text-xs text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

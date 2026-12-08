import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

/**
 * Smoke-test component: a static rendering of the "UI magician Agent" panel
 * from the attached Figma frame.
 *
 * Deliberately self-contained — no props, no state, no app imports. The fields
 * and buttons are inert placeholders; nothing here is wired to anything.
 *
 * The colours are Tailwind arbitrary values rather than semantic tokens: the
 * frame's dark palette has no counterpart in this repo's token set. They are
 * confined to this file.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-black px-5 py-5 font-primary-light"
  >
    <div className="flex items-start justify-between gap-4">
      <h2 className="text-sm text-[#b5b5b5]">UI magician Agent</h2>
      <IoSettingsOutline aria-hidden className="text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUpOutline aria-hidden className="text-[#8b9291]" size={12} />
      <span className="text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[68px] flex items-center gap-3">
      <IoChevronUpOutline aria-hidden className="text-[#b2b2b1]" size={14} />
      <h3 className="text-sm text-[#b2b2b1]">Add New Design</h3>
    </div>

    <div className="mt-[26px] flex items-center gap-3">
      <label htmlFor="test-card-token" className="text-2xs text-[#a4a4a3]">
        Personal Access Token
      </label>
      <IoInformationCircleOutline
        aria-hidden
        className="text-[#a4a4a3]"
        size={15}
      />
    </div>

    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-3 text-2xs text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-3">
      <label htmlFor="test-card-url" className="text-2xs text-[#a3a3a2]">
        Design URL
      </label>
      <IoInformationCircleOutline
        aria-hidden
        className="text-[#a3a3a2]"
        size={15}
      />
    </div>

    <input
      id="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-3 text-2xs text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-6 flex justify-center gap-4">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <h2 className="mt-12 text-sm text-[#b0b0b0]">Recent Breakdowns</h2>
  </div>
);

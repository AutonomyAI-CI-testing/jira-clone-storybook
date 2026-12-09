/**
 * A self-contained reproduction of a Figma frame, used to smoke-test the
 * design -> component -> preview path. It takes no props and no screen renders
 * it.
 *
 * The frame's palette is not part of this repo's semantic token vocabulary, and
 * adding tokens would mean editing the theme blocks in `src/app/styles/app.css`,
 * so the colours below are written as literal values on purpose.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[#B5B5B5]"
  >
    <header className="flex items-start justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <GearIcon />
    </header>

    <div className="mt-3 flex items-center gap-2 text-[#8B9291]">
      <ChevronUpIcon />
      <span className="truncate text-xs">From entire frame to a singl...</span>
    </div>

    {/* The frame's empty band between the collapsed row and the section below. */}
    <div aria-hidden="true" className="h-16" />

    <div className="flex items-center gap-2 text-[#B2B2B1]">
      <ChevronUpIcon />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <div className="mt-5 flex items-center gap-2 text-[#A4A4A3]">
      <span className="text-xs">Personal Access Token</span>
      <InfoIcon />
    </div>
    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-2 w-full border border-[#A5ADAD] bg-[#272822] px-3 py-2 text-xs text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-2 text-[#A3A3A2]">
      <span className="text-xs">Design URL</span>
      <InfoIcon />
    </div>
    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-2 w-full border-2 border-[#929291] bg-[#272822] px-3 py-2 text-xs text-[#71726E] placeholder:text-[#71726E]"
    />

    <div className="mt-6 flex gap-4 pl-6">
      <button
        type="button"
        className="w-[85px] rounded bg-[#843A17] py-2.5 text-xs text-[#8C8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="w-[85px] rounded bg-[#843A17] py-2.5 text-xs text-[#8C8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-12 font-primary-bold text-xs text-[#B0B0B0]">
      Recent Breakdowns
    </p>
  </div>
);

const ChevronUpIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="10"
    height="6"
    viewBox="0 0 10 6"
    fill="none"
  >
    <path
      d="M1 5L5 1L9 5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const GearIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4M12 8h.01" />
  </svg>
);

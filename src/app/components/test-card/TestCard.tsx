import cx from "classix";

/**
 * Self-contained smoke-test card reproducing the "UI magician Agent" Figma frame.
 *
 * It takes no props and carries its own content, and no screen or route in the app
 * reaches it. Its colours are the frame's own literal values rather than the app's
 * semantic tokens, so it must never be treated as a design-system component.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] p-5 font-primary text-[13.5px] text-[#b5b5b5]"
  >
    <div className="flex items-start justify-between gap-4">
      <h1 className="font-primary-bold">UI magician Agent</h1>
      <GearMark />
    </div>

    <p className="mt-4 flex items-center gap-2 text-[11.5px] text-[#8b9291]">
      <ChevronMark className="h-[5px] w-2" />
      <span className="truncate">From entire frame to a single component</span>
    </p>

    <h2 className="mt-[76px] flex items-center gap-1.5 font-primary-bold text-[#b2b2b1]">
      <ChevronMark className="h-2 w-3" />
      Add New Design
    </h2>

    <div className="mt-7">
      <label
        htmlFor="test-card-token"
        className="flex items-center gap-1.5 text-[11.5px] text-[#a4a4a3]"
      >
        Personal Access Token
        <InfoMark />
      </label>
      <input
        id="test-card-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2.5 w-full border border-[#a5adad] bg-[#272822] px-4 py-2.5 text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-2.5">
      <label
        htmlFor="test-card-url"
        className="flex items-center gap-1.5 text-[11.5px] text-[#a3a3a2]"
      >
        Design URL
        <InfoMark />
      </label>
      <input
        id="test-card-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-2.5 w-full border-2 border-[#929291] bg-[#272822] px-4 py-2.5 text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />
    </div>

    <div className="mt-[18px] flex justify-center gap-4">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <h3 className="mt-11 font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const CardButton = ({ children }: { children: React.ReactNode }) => (
  <button
    type="button"
    className="rounded bg-[#843a17] px-4 py-2.5 font-primary-bold text-[11.5px] text-[#8c8078]"
  >
    {children}
  </button>
);

const ChevronMark = ({ className }: { className?: string }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 12 8"
    fill="none"
    strokeWidth={2}
    className={cx("shrink-0 stroke-[#b5b5b5]", className)}
  >
    <path d="M1 7 6 2l5 5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const InfoMark = () => (
  <span
    aria-hidden="true"
    className="flex h-[15px] w-[15px] shrink-0 items-center justify-center rounded-full border border-[#a4a4a3] text-[9px] leading-none text-[#a4a4a3]"
  >
    i
  </span>
);

const GearMark = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    strokeWidth={2}
    className="h-4 w-3.5 shrink-0 stroke-[#b5b5b5]"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

/**
 * Static reproduction of the supplied Figma frame ("UI magician Agent" settings
 * panel), laid out with Tailwind utility classes.
 *
 * Self-contained: no props, no state, no data. The frame's own colours are
 * written as arbitrary values because this repo's Tailwind config exposes only
 * semantic theme tokens, and the panel's near-black and burnt-orange have no
 * token counterpart.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="h-[508px] w-[254px] bg-[#000000] px-5 py-5 font-primary"
  >
    {/* Panel title */}
    <div className="flex items-start justify-between">
      <h2 className="text-[13.5px] font-primary-bold text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <button
        type="button"
        aria-label="Settings"
        className="shrink-0 text-[#b5b5b5]"
      >
        <GearGlyph />
      </button>
    </div>

    {/* Collapsed frame summary */}
    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <span className="shrink-0 text-[#8b9291]">
        <ChevronSmallGlyph />
      </span>
      <span className="min-w-0 truncate text-[11.5px] font-primary-bold text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <span className="shrink-0 text-[#b2b2b1]">
        <ChevronLargeGlyph />
      </span>
      <h3 className="text-[13.5px] font-primary-bold text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    {/* Personal Access Token */}
    <label className="mt-[24px] block">
      <span className="flex items-center gap-[5px] text-[11.5px] font-primary-bold text-[#a4a4a3]">
        Personal Access Token
        <InfoGlyph />
      </span>
      <input
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[12px] h-[37px] w-[211px] border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] font-primary-bold text-[#737470] placeholder:text-[#737470]"
      />
    </label>

    {/* Design URL */}
    <label className="mt-[11px] block">
      <span className="flex items-center gap-[5px] text-[11.5px] font-primary-bold text-[#a3a3a2]">
        Design URL
        <InfoGlyph />
      </span>
      <input
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-[12px] h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] font-primary-bold text-[#71726e] placeholder:text-[#71726e]"
      />
    </label>

    {/* Actions */}
    <div className="mt-[22px] flex justify-end gap-[17px] pr-[3px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-primary-bold text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-primary-bold text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    {/* Recent Breakdowns */}
    <h3 className="mt-[47px] text-[13.5px] font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

export default TestCard;

const GearGlyph = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronSmallGlyph = () => (
  <svg
    width="8"
    height="5"
    viewBox="0 0 8 5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1 4 4 1 7 4" />
  </svg>
);

const ChevronLargeGlyph = () => (
  <svg
    width="12"
    height="8"
    viewBox="0 0 12 8"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M1.5 6.5 6 2 10.5 6.5" />
  </svg>
);

const InfoGlyph = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 15 15"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="7.5" cy="4.6" r="0.9" fill="currentColor" />
    <rect x="6.7" y="6.6" width="1.6" height="5" rx="0.8" fill="currentColor" />
  </svg>
);

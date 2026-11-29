/**
 * Smoke-test component built from a Figma frame (a dark "UI magician Agent" panel).
 *
 * Self-contained on purpose: no props, no state, no data. The frame's palette has no
 * match among this repo's semantic tokens (its theme is light Atlassian blue), so the
 * colours below are the frame's own values written as arbitrary Tailwind utilities.
 * Measurements come from the frame's extracted style guide: a 254 x 508 panel at 1x.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#000000] px-5 pb-[62px] pt-5 font-semibold text-[#b5b5b5]"
    >
      {/* Header: title + settings */}
      <div className="flex h-4 items-center justify-between">
        <span className="text-[13.5px] leading-4">UI magician Agent</span>
        <GearIcon />
      </div>

      {/* Collapsed disclosure row */}
      <div className="ml-[3px] mt-[18px] flex h-4 items-center gap-[9px]">
        <ChevronUp width={8} height={5} />
        <span className="text-[11.5px] leading-4 text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header */}
      <div className="ml-[6px] mt-[75px] flex h-4 items-center gap-[5px]">
        <ChevronUp width={12} height={8} />
        <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-7 flex h-[14px] items-center gap-2">
        <label
          htmlFor="figma-personal-access-token"
          className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <InfoIcon />
      </div>
      <input
        id="figma-personal-access-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-[11px] flex h-[14px] items-center gap-2">
        <label
          htmlFor="figma-design-url"
          className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <InfoIcon />
      </div>
      <input
        id="figma-design-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="ml-[23px] mt-[21px] flex gap-[15px]">
        <ActionButton>Awesome</ActionButton>
        <ActionButton>Prepare</ActionButton>
      </div>

      {/* Recent Breakdowns */}
      <div className="mt-[45px] h-4 text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </div>
    </div>
  );
};

const ActionButton = ({ children }: { children: string }): JSX.Element => {
  return (
    <button
      type="button"
      className="h-10 w-[87px] rounded border border-black bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
    >
      {children}
    </button>
  );
};

const ChevronUp = ({
  width,
  height,
}: {
  width: number;
  height: number;
}): JSX.Element => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 12 8"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M1 6.5 6 1.5l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const InfoIcon = (): JSX.Element => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="7.5" cy="7.5" r="6.75" stroke="currentColor" />
      <circle cx="7.5" cy="4.6" r="0.85" fill="currentColor" />
      <path
        d="M7.5 7v4"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </svg>
  );
};

const GearIcon = (): JSX.Element => {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
      <path
        d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

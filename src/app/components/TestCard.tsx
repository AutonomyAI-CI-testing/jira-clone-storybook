/**
 * TestCard
 *
 * A static reproduction of the "UI magician Agent" Figma frame
 * (node 2-2 of Test Page / Simple [FOR TESTING]).
 *
 * Smoke test only: no props, no state, no data. Every value below — positions,
 * sizes, colours and line heights — is taken from the frame's exported style
 * guide, not estimated from the picture. They are written as Tailwind arbitrary
 * values because the frame's palette (a warm dark grey, a burnt orange) has no
 * counterpart in the app's theme tokens, which are built on Atlassian blue.
 *
 * The frame's four icons are drawn here as inline SVG at the sizes the frame
 * gives them: the exported assets are bitmap PNGs wrapped in <svg>, and the
 * change is limited to this one file, so they cannot be added as asset files.
 */

const infoIcon = (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="15"
    height="15"
    viewBox="0 0 15 15"
  >
    <circle
      cx="7.5"
      cy="7.5"
      r="6.75"
      fill="none"
      stroke="#b8b8b8"
      strokeWidth="1.5"
    />
    <circle cx="7.5" cy="4.6" r="0.9" fill="#b8b8b8" />
    <path
      d="M7.5 6.9v3.9"
      stroke="#b8b8b8"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const chevronUpSmall = (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="8"
    height="5"
    viewBox="0 0 8 5"
  >
    <path
      d="M1 4L4 1L7 4"
      fill="none"
      stroke="#d4d4d4"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const chevronUpLarge = (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="12"
    height="8"
    viewBox="0 0 12 8"
  >
    <path
      d="M1.5 6.5L6 2L10.5 6.5"
      fill="none"
      stroke="#d4d4d4"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const gearIcon = (
  <svg
    aria-hidden="true"
    className="shrink-0"
    width="14"
    height="16"
    viewBox="0 0 14 16"
  >
    <path
      d="M11.72 6.69L13.33 7.08L13.33 8.92L11.72 9.31A4.9 4.9 0 0 1 11.26 10.42L12.13 11.82L10.82 13.13L9.42 12.26A4.9 4.9 0 0 1 8.31 12.72L7.92 14.33L6.08 14.33L5.69 12.72A4.9 4.9 0 0 1 4.58 12.26L3.18 13.13L1.87 11.82L2.74 10.42A4.9 4.9 0 0 1 2.28 9.31L0.67 8.92L0.67 7.08L2.28 6.69A4.9 4.9 0 0 1 2.74 5.58L1.87 4.18L3.18 2.87L4.58 3.74A4.9 4.9 0 0 1 5.69 3.28L6.08 1.67L7.92 1.67L8.31 3.28A4.9 4.9 0 0 1 9.42 3.74L10.82 2.87L12.13 4.18L11.26 5.58A4.9 4.9 0 0 1 11.72 6.69Z"
      fill="#c9c9c9"
    />
    <path d="M9 8A2 2 0 1 1 5 8A2 2 0 1 1 9 8Z" fill="#131313" />
  </svg>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col overflow-hidden bg-[#131313] font-[family-name:Inter,system-ui,sans-serif]"
  >
    {/* 254x9 strip across the top of the frame */}
    <div className="h-[9px] w-full shrink-0 bg-[#1c1c1c]" />

    <div className="flex flex-col px-5 pb-[62px]">
      {/* Header — title at (20,20), gear at (216,20) */}
      <div className="mt-[11px] flex items-center justify-between pr-1">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        {gearIcon}
      </div>

      {/* Collapsed row — chevron at (23,57), label at (40,54) */}
      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        {chevronUpSmall}
        <span className="truncate text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section header — chevron at (26,150), label at (43,145) */}
      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        {chevronUpLarge}
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token — label at (20,189), info at (173,187) */}
      <div className="mt-[27px] flex items-center justify-between pr-[46px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        {infoIcon}
      </div>
      <div className="mt-[11px] flex h-9 w-[211px] items-center border border-[#a5adad] bg-[#272822] pl-[18px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL — label at (20,262), info at (100,260) */}
      <div className="mt-[11px] flex items-center justify-between pr-[119px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        {infoIcon}
      </div>
      <div className="mt-[10px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-[18px]">
        <span className="text-[10.5px] font-semibold leading-[12.71px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Buttons — 85x37 each, at (44,347) and (146,346) */}
      <div className="ml-6 mt-[23px] flex gap-[17px]">
        {["Awesome", "Prepare"].map((label) => (
          <div
            key={label}
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17]"
          >
            <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Footer heading at (20,430) */}
      <h2 className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  </div>
);

/**
 * TestCard — a one-off smoke-test artifact, not part of the product's component library.
 *
 * It renders the "UI magician Agent" Figma frame (node 2:2) as a self-contained, prop-less
 * card so we can confirm a design frame becomes a real, rendering component. The design's
 * own hex values are used directly rather than the app's semantic tokens: the frame is a
 * dark dev-tool panel with brown actions, and no token in the system defines those hues.
 *
 * Spacing is approximated from the frame's 254x508 space. Visual fidelity is deliberately
 * not the bar here.
 */

const GLYPH_CLASS = "shrink-0 text-[#d5d9d5]";

const LABEL_CLASS = "text-[11.5px] leading-[13.92px]";

/** The two action buttons the frame shows, left to right. */
const ACTION_LABELS = ["Awesome", "Prepare"];

const ChevronUpIcon = ({
  width,
  height,
}: {
  width: number;
  height: number;
}) => (
  <svg
    aria-hidden="true"
    className={GLYPH_CLASS}
    fill="none"
    height={height}
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={1.5}
    viewBox={`0 0 ${width} ${height}`}
    width={width}
  >
    <path d={`M1 ${height - 1} L${width / 2} 1 L${width - 1} ${height - 1}`} />
  </svg>
);

const InfoIcon = () => (
  <svg
    aria-hidden="true"
    className={GLYPH_CLASS}
    fill="none"
    height={15}
    viewBox="0 0 15 15"
    width={15}
  >
    <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth={1.3} />
    <path
      d="M7.5 7v3.4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={1.3}
    />
    <circle cx="7.5" cy="4.5" r="0.8" fill="currentColor" />
  </svg>
);

const SettingsIcon = () => (
  <svg
    aria-hidden="true"
    className={`${GLYPH_CLASS} mr-1`}
    fill="currentColor"
    height={16}
    viewBox="0 0 24 24"
    width={14}
  >
    <path d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm7.43-2.53c.04-.32.07-.64.07-.97s-.03-.66-.07-.97l2.11-1.63a.5.5 0 0 0 .12-.64l-2-3.46a.5.5 0 0 0-.61-.22l-2.49 1a7.3 7.3 0 0 0-1.69-.98l-.38-2.65A.49.49 0 0 0 14 2h-4a.49.49 0 0 0-.49.42l-.38 2.65c-.61.25-1.17.58-1.69.98l-2.49-1a.5.5 0 0 0-.61.22l-2 3.46a.5.5 0 0 0 .12.64l2.11 1.63c-.04.31-.07.64-.07.97s.03.66.07.97l-2.11 1.63a.5.5 0 0 0-.12.64l2 3.46c.13.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.04.24.24.42.49.42h4c.25 0 .45-.18.49-.42l.38-2.65c.61-.25 1.17-.58 1.69-.98l2.49 1c.22.08.48 0 .61-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.63Z" />
  </svg>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] font-primary"
  >
    <div className="h-[9px] w-full shrink-0 bg-[#161613]" />

    <div className="flex flex-1 flex-col px-5 pb-[62px] pt-[11px]">
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <SettingsIcon />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
        <ChevronUpIcon height={5} width={8} />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <ChevronUpIcon height={8} width={12} />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className={`mt-[28px] flex items-center gap-3 ${LABEL_CLASS}`}>
        <span className="text-[#a4a4a3]">Personal Access Token</span>
        <InfoIcon />
      </div>

      <div
        className={`mt-3 flex h-[36px] w-[211px] items-center border border-[#A5ADAD] bg-[#272822] pl-[19px] ${LABEL_CLASS} text-[#737470]`}
      >
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <div className={`mt-[11px] flex items-center gap-3 ${LABEL_CLASS}`}>
        <span className="text-[#a3a3a2]">Design URL</span>
        <InfoIcon />
      </div>

      <div className="mt-[11px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] pl-5 text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </div>

      <div className="mt-[23px] flex gap-[17px] pl-6">
        {ACTION_LABELS.map((label) => (
          <div
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
            key={label}
          >
            {label}
          </div>
        ))}
      </div>

      <span className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  </div>
);

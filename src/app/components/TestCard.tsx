import cx from "classix";

/**
 * A reproduction of the "UI magician Agent" Figma frame, kept as a single
 * self-contained card. It is not wired into the app.
 *
 * The frame's palette (olive panel, near-black fields, rust actions) has no
 * counterpart in the app's semantic tokens, so its colours are literal values
 * read from the frame rather than theme tokens — a token-based version would
 * recolour itself under each of the app's five themes.
 */
const panelBackground = "bg-[#1C1D17]";
const fieldBackground = "bg-[#272822]";
const actionBackground = "bg-[#843A17]";

const headingTextClass = "font-primary-bold text-[13.5px] leading-[16.34px]";
const bodyTextClass = "font-primary text-[11.5px] leading-[13.92px]";

export const TestCard = () => (
  <div
    id="testElem"
    className={cx(
      "flex min-h-[508px] w-[254px] flex-col px-[20px] pb-[20px] pt-[20px]",
      panelBackground
    )}
  >
    <div className="flex items-center justify-between">
      <span className={cx(headingTextClass, "text-[#b5b5b5]")}>
        UI magician Agent
      </span>
      <SettingsIcon />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <ChevronUpIcon width={8} height={5} color="#8b9291" />
      <span className={cx(bodyTextClass, "truncate text-[#8b9291]")}>
        From entire frame to a singl…
      </span>
    </div>

    <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
      <ChevronUpIcon width={12} height={8} color="#b2b2b1" />
      <span className={cx(headingTextClass, "text-[#b2b2b1]")}>
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[13px]">
      <span className={cx(bodyTextClass, "text-[#a4a4a3]")}>
        Personal Access Token
      </span>
      <InfoIcon color="#a4a4a3" />
    </div>

    <div
      className={cx(
        "mt-[9px] flex h-[39px] w-full items-center border border-[#a5adad] px-[19px]",
        fieldBackground
      )}
    >
      <span className={cx(bodyTextClass, "truncate text-[#737470]")}>
        figd_xxxxxxxxxxxxxxxxxx
      </span>
    </div>

    <div className="mt-[10px] flex items-center gap-[13px]">
      <span className={cx(bodyTextClass, "text-[#a3a3a2]")}>Design URL</span>
      <InfoIcon color="#a3a3a2" />
    </div>

    <div
      className={cx(
        "mt-[8px] flex h-[41px] w-full items-center border-2 border-[#929291] px-[19px]",
        fieldBackground
      )}
    >
      <span className="truncate font-primary text-[10.5px] leading-[12.71px] text-[#71726e]">
        https://www.figma.com/file/:
      </span>
    </div>

    <div className="ml-[23px] mt-[18px] flex items-center gap-[15px]">
      <ActionButton>Awesome</ActionButton>
      <ActionButton>Prepare</ActionButton>
    </div>

    <span className={cx(headingTextClass, "mt-[48px] text-[#b0b0b0]")}>
      Recent Breakdowns
    </span>
  </div>
);

/** The frame's action buttons are static artwork, so they are not buttons. */
const ActionButton = ({ children }: ActionButtonProps) => (
  <div
    className={cx(
      "flex h-[37px] w-[85px] items-center justify-center rounded",
      actionBackground
    )}
  >
    <span className={cx(headingTextClass, "text-[11.5px] text-[#8c8078]")}>
      {children}
    </span>
  </div>
);

const SettingsIcon = () => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="16"
    stroke="#b5b5b5"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    width="16"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

const ChevronUpIcon = ({ width, height, color }: ChevronUpIconProps) => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height={height}
    stroke={color}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 12 8"
    width={width}
  >
    <path d="M1 6.5 6 1.5l5 5" />
  </svg>
);

const InfoIcon = ({ color }: InfoIconProps) => (
  <svg
    aria-hidden="true"
    className="shrink-0"
    fill="none"
    height="15"
    stroke={color}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.5"
    viewBox="0 0 24 24"
    width="15"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-5" />
    <path d="M12 8h.01" />
  </svg>
);

interface ActionButtonProps {
  children: React.ReactNode;
}

interface ChevronUpIconProps {
  width: number;
  height: number;
  color: string;
}

interface InfoIconProps {
  color: string;
}

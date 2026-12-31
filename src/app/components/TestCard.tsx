/**
 * Static reproduction of the "UI magician Agent" Figma frame.
 *
 * Smoke test only: the frame's palette (dark) and typeface (Inter) sit outside this
 * app's semantic tokens and Circular families, so the design's own values are used
 * literally. Self-contained and presentational — no props, no state, no handlers.
 */
import type { ReactNode } from "react";

const ICON_SRC = {
  settings: "/images/test-card/settings.png",
  chevronSmall: "/images/test-card/chevron-small.png",
  chevronLarge: "/images/test-card/chevron-large.png",
  info: "/images/test-card/info.png",
  infoAlt: "/images/test-card/info-alt.png",
} as const;

interface FieldLabelProps {
  htmlFor: string;
  iconSrc: string;
  iconAlt: string;
  children: ReactNode;
}

const FieldLabel = ({
  htmlFor,
  iconSrc,
  iconAlt,
  children,
}: FieldLabelProps) => (
  <div className="flex h-[15px] items-center gap-4">
    <label htmlFor={htmlFor} className="text-[#A4A4A3]">
      {children}
    </label>
    <img src={iconSrc} alt={iconAlt} className="h-[15px] w-[15px] shrink-0" />
  </div>
);

const PanelButton = ({ children }: { children: ReactNode }) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8C8078]"
  >
    {children}
  </button>
);

export const TestCard = () => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-[Inter,system-ui,sans-serif] text-[11.5px] font-semibold leading-[13.92px] text-[#B5B5B5]"
  >
    <div className="flex h-4 items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px]">UI magician Agent</span>
      <img
        src={ICON_SRC.settings}
        alt="Settings"
        className="h-4 w-[14px] shrink-0"
      />
    </div>

    <div className="mt-[18px] flex h-[14px] items-center gap-[9px] text-[#8B9291]">
      <img
        src={ICON_SRC.chevronSmall}
        alt=""
        aria-hidden="true"
        className="h-[5px] w-2 shrink-0"
      />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex h-4 items-center gap-[5px] text-[13.5px] leading-[16.34px] text-[#B2B2B1]">
      <img
        src={ICON_SRC.chevronLarge}
        alt=""
        aria-hidden="true"
        className="h-2 w-3 shrink-0"
      />
      <span>Add New Design</span>
    </div>

    <div className="mt-[28px]">
      <FieldLabel
        htmlFor="test-card-token"
        iconSrc={ICON_SRC.info}
        iconAlt="More information about Personal Access Token"
      >
        Personal Access Token
      </FieldLabel>
      <input
        id="test-card-token"
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[11px] h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <FieldLabel
        htmlFor="test-card-url"
        iconSrc={ICON_SRC.infoAlt}
        iconAlt="More information about Design URL"
      >
        Design URL
      </FieldLabel>
      <input
        id="test-card-url"
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[12.71px] text-[#71726E] placeholder:text-[#71726E]"
      />
    </div>

    <div className="mt-[23px] flex h-[37px] items-center justify-end gap-[17px]">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <div className="mt-[46px] h-[17px] text-[13.5px] leading-[16.34px] text-[#B0B0B0]">
      Recent Breakdowns
    </div>
  </div>
);

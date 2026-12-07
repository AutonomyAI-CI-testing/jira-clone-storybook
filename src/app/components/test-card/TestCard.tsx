import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const DESIGN_URL_PLACEHOLDER = "https://www.figma.com/file/:";
const ACTIONS = ["Awesome", "Prepare"] as const;

/**
 * Static reproduction of the "UI magician Agent" Figma frame, kept as a
 * standalone smoke test: no props, no state and no interactivity.
 *
 * The frame's palette is its own fixed dark scheme, so it is written as
 * literal values rather than the app's semantic tokens, which would repaint
 * the panel with the current theme.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline
          aria-hidden="true"
          className="shrink-0 text-[#b5b5b5]"
          size={15}
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <IoChevronUp
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
          size={9}
        />
        <span className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <IoChevronUp
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
          size={13}
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a4a4a3]"
          size={15}
        />
      </div>

      <div className="mt-[12px] flex h-9 w-full items-center border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#737470]">
        {TOKEN_PLACEHOLDER}
      </div>

      <div className="mt-[11px] flex items-center gap-2">
        <span className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a3a3a2]"
          size={15}
        />
      </div>

      <div className="mt-[11px] flex h-[37px] w-full items-center border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e]">
        {DESIGN_URL_PLACEHOLDER}
      </div>

      <div className="mt-[22px] flex justify-center gap-[17px]">
        {ACTIONS.map((action) => (
          <div
            key={action}
            className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
          >
            {action}
          </div>
        ))}
      </div>

      <span className="mt-[46px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

import iconChevronCollapsed from "./assets/icon-chevron-collapsed.png";
import iconChevronSection from "./assets/icon-chevron-section.png";
import iconGear from "./assets/icon-gear.png";
import iconInfoToken from "./assets/icon-info-token.png";
import iconInfoUrl from "./assets/icon-info-url.png";

/**
 * TestCard — static smoke-test component built from the Figma frame
 * "Test-Page---Simple--FOR-TESTING-" (node 2:2).
 *
 * Self-contained: takes no props, holds no state and reads nothing from the
 * app. Layout, colours and type are approximated from the Figma export's style
 * guide; the frame is a 254x508 dark side panel.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#1C1D17] px-[20px] pt-[20px] font-[Inter,_system-ui,_sans-serif] antialiased"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] font-semibold leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <img
          src={iconGear}
          alt="Settings"
          width={14}
          height={16}
          className="h-[16px] w-[14px] shrink-0"
        />
      </div>

      {/* Collapsed summary row */}
      <div className="mt-[18px] flex items-center gap-[9px]">
        <img
          src={iconChevronCollapsed}
          alt=""
          width={8}
          height={5}
          className="h-[5px] w-[8px] shrink-0"
        />
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-[5px]">
        <img
          src={iconChevronSection}
          alt=""
          width={12}
          height={8}
          className="h-[8px] w-[12px] shrink-0"
        />
        <span className="text-[13.5px] font-semibold leading-[16px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token field */}
      <div className="mt-[28px] flex items-center gap-[22px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#A4A4A3]">
          Personal Access Token
        </span>
        <img
          src={iconInfoToken}
          alt="About personal access tokens"
          width={15}
          height={15}
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>
      <div className="mt-[10px] flex h-[39px] items-center border border-[#A5ADAD] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL field */}
      <div className="mt-[10px] flex items-center gap-[18px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#A3A3A2]">
          Design URL
        </span>
        <img
          src={iconInfoUrl}
          alt="About design URLs"
          width={15}
          height={15}
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>
      <div className="mt-[9px] flex h-[41px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
        <span className="text-[11.5px] font-semibold leading-[14px] text-[#71726E]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* Actions */}
      <div className="mt-[20px] flex gap-[17px] pl-[24px]">
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold leading-[14px] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold leading-[14px] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      {/* Footer */}
      <span className="mt-[46px] text-[13.5px] font-semibold leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </span>
    </div>
  );
}

export default TestCard;

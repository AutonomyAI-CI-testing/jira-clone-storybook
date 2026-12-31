import chevronLarge from "./assets/chevron-large.png";
import chevronSmall from "./assets/chevron-small.png";
import gear from "./assets/gear.png";
import infoToken from "./assets/info-token.png";
import infoUrl from "./assets/info-url.png";
import topStrip from "./assets/top-strip.png";

/**
 * Smoke-test reproduction of the "UI magician Agent" Figma frame.
 *
 * Self-contained: no props, no state. The panel is a static picture of the
 * frame — the inputs are not editable and the buttons do nothing.
 */
export function TestCard() {
  return (
    <div
      id="testElem"
      className="relative flex h-[508px] w-[254px] flex-col overflow-hidden bg-[#000000]"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* top strip (Background.png, 254x9 at 0,0) */}
      <img
        src={topStrip}
        alt=""
        className="absolute left-0 top-0 h-[9px] w-full object-cover"
      />

      {/* header: title + settings gear (20,20 / 216,20) */}
      <div className="flex items-center justify-between px-[20px] pt-[20px]">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img src={gear} alt="Settings" className="h-[16px] w-[14px]" />
      </div>

      {/* collapsed row: From entire frame to a singl... (chevron 23,57 / text 40,54) */}
      <div className="mt-[18px] flex items-center gap-[9px] px-[23px]">
        <img src={chevronSmall} alt="" className="h-[5px] w-[8px]" />
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* section header: Add New Design (chevron 26,150 / text 43,145) */}
      <div className="mt-[78px] flex items-center gap-[7px] px-[26px]">
        <img src={chevronLarge} alt="" className="h-[8px] w-[12px]" />
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      {/* Personal Access Token label + info icon (20,189 / 173,187) */}
      <div className="mt-[28px] flex items-center justify-between px-[20px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a4a4a3]">
          Personal Access Token
        </span>
        <img
          src={infoToken}
          alt="More information"
          className="h-[15px] w-[15px]"
        />
      </div>

      {/* token input (20,215, 211x36) */}
      <div className="mx-[20px] mt-[8px] flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      {/* Design URL label + info icon (20,262 / 100,260) */}
      <div className="mt-[11px] flex items-center gap-[8px] px-[20px]">
        <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#a3a3a2]">
          Design URL
        </span>
        <img
          src={infoUrl}
          alt="More information"
          className="h-[15px] w-[15px]"
        />
      </div>

      {/* url input (20,287, 211x37) */}
      <div className="mx-[20px] mt-[10px] flex h-[37px] w-[211px] items-center border-2 border-[#929291] bg-[#272822] px-[20px]">
        <span className="text-[10.5px] font-semibold leading-[12.71px] text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      {/* buttons (Awesome 44,347 / Prepare 146,346, 85x37 each) */}
      <div className="mt-[23px] flex gap-[17px] pl-[44px]">
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843a17]">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
            Awesome
          </span>
        </div>
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded-[4px] bg-[#843a17]">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]">
            Prepare
          </span>
        </div>
      </div>

      {/* Recent Breakdowns (20,430) */}
      <div className="mt-[46px] px-[20px]">
        <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#b0b0b0]">
          Recent Breakdowns
        </span>
      </div>
    </div>
  );
}

/**
 * TestCard
 *
 * A static reproduction of the "Test Page — Simple" Figma frame: a narrow dark
 * panel with an agent header, two section rows, two labelled fields and a pair
 * of action buttons.
 *
 * Self-contained by design — no props, no state, no data. The fields and
 * buttons are inert markup, so nothing here needs wiring up.
 *
 * The frame's palette (a light-on-dark tool UI) has no equivalent in this
 * repo's semantic colour tokens, which are the light Jira set, so the colours
 * are written as literal values read from the design's style guide.
 */

const LABEL_ROW_CLASS = "flex items-center gap-4";

const LABEL_TEXT_CLASS = "text-[11.5px] leading-[13.92px]";

const SECTION_ROW_CLASS = "flex items-center gap-[9px]";

const FIELD_CLASS = "flex items-center bg-[#272822] px-4";

const BUTTON_CLASS =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <img src="/test-card/settings.png" width={14} height={16} alt="Settings" />
      </div>

      <div className={`mt-[18px] ${SECTION_ROW_CLASS}`}>
        <img src="/test-card/chevron-up-sm.png" width={8} height={5} alt="" />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className={`mt-[76px] ${SECTION_ROW_CLASS}`}>
        <img src="/test-card/chevron-up.png" width={12} height={8} alt="" />
        <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className={`mt-7 ${LABEL_ROW_CLASS}`}>
        <span className={`${LABEL_TEXT_CLASS} text-[#a4a4a3]`}>
          Personal Access Token
        </span>
        <img
          src="/test-card/info.png"
          width={15}
          height={15}
          alt="About the personal access token"
        />
      </div>
      <div
        className={`mt-3 h-9 border border-[#A5ADAD] text-[11.5px] leading-[13.92px] text-[#737470] ${FIELD_CLASS}`}
      >
        figd_xxxxxxxxxxxxxxxxxx
      </div>

      <div className={`mt-[11px] ${LABEL_ROW_CLASS}`}>
        <span className={`${LABEL_TEXT_CLASS} text-[#a3a3a2]`}>
          Design URL
        </span>
        <img
          src="/test-card/info-alt.png"
          width={15}
          height={15}
          alt="About the design URL"
        />
      </div>
      <div
        className={`mt-[11px] h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e] ${FIELD_CLASS}`}
      >
        https://www.figma.com/file/:
      </div>

      <div className="mt-[22px] flex justify-end gap-[17px]">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <p className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

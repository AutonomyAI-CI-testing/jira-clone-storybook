// Smoke test: the Figma frame "UI magician Agent" rendered as a static component.
// Colours are the design's own hexes (a standalone dark popup with no counterpart in
// the app's six theme ramps) and the type uses the repo's Circular families at the
// design's sizes. Approximate fidelity is intentional — see task/PLAN.md.
const palette = {
  surface: "#1C1D17",
  title: "#b5b5b5",
  row: "#8b9291",
  section: "#b2b2b1",
  fieldLabel: "#a4a4a3",
  fieldLabelAlt: "#a3a3a2",
  fieldFill: "#272822",
  fieldBorder: "#a5adad",
  fieldBorderAlt: "#929291",
  placeholder: "#737470",
  placeholderAlt: "#71726e",
  buttonFill: "#843A17",
  buttonText: "#8c8078",
  heading: "#b0b0b0",
};

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col p-5 font-primary"
    style={{ backgroundColor: palette.surface }}
  >
    <div className="flex items-center justify-between">
      <span
        className="font-primary-bold text-[13.5px] leading-4"
        style={{ color: palette.title }}
      >
        UI magician Agent
      </span>
      <img
        src="/images/test-card/gear.png"
        alt="Settings"
        className="h-4 w-[14px]"
      />
    </div>

    <div className="ml-[3px] mt-[18px] flex items-center gap-[9px]">
      <img
        src="/images/test-card/chevron-row.png"
        alt=""
        className="h-[5px] w-2"
      />
      <span
        className="text-[11.5px] leading-[14px]"
        style={{ color: palette.row }}
      >
        From entire frame to a singl...
      </span>
    </div>

    {/* Reserved space for the collapsed region above the section. */}
    <div className="ml-[6px] mt-[77px] flex items-center gap-[5px]">
      <img
        src="/images/test-card/chevron-section.png"
        alt=""
        className="h-2 w-3"
      />
      <span
        className="font-primary-bold text-[13.5px] leading-4"
        style={{ color: palette.section }}
      >
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex items-center gap-[10px]">
      <span
        className="text-[11.5px] leading-[14px]"
        style={{ color: palette.fieldLabel }}
      >
        Personal Access Token
      </span>
      <img
        src="/images/test-card/info-token.png"
        alt="More information"
        className="h-[15px] w-[15px]"
      />
    </div>

    <input
      type="text"
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-[12px] h-9 w-full border border-solid px-[19px] text-[11.5px] leading-[14px]"
      style={{
        backgroundColor: palette.fieldFill,
        borderColor: palette.fieldBorder,
        color: palette.placeholder,
      }}
    />

    <div className="mt-[11px] flex items-center gap-[10px]">
      <span
        className="text-[11.5px] leading-[14px]"
        style={{ color: palette.fieldLabelAlt }}
      >
        Design URL
      </span>
      <img
        src="/images/test-card/info-url.png"
        alt="More information"
        className="h-[15px] w-[15px]"
      />
    </div>

    <input
      type="text"
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full border-2 border-solid px-[19px] text-[10.5px] leading-[13px]"
      style={{
        backgroundColor: palette.fieldFill,
        borderColor: palette.fieldBorderAlt,
        color: palette.placeholderAlt,
      }}
    />

    <div className="ml-[23px] mt-[20px] flex gap-[17px]">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded text-[11.5px] leading-[14px]"
        style={{ backgroundColor: palette.buttonFill, color: palette.buttonText }}
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded text-[11.5px] leading-[14px]"
        style={{ backgroundColor: palette.buttonFill, color: palette.buttonText }}
      >
        Prepare
      </button>
    </div>

    <p
      className="mt-[49px] font-primary-bold text-[13.5px] leading-4"
      style={{ color: palette.heading }}
    >
      Recent Breakdowns
    </p>
  </div>
);

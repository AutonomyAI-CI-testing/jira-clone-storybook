/**
 * Smoke-test component: a static recreation of the "UI magician Agent" panel
 * from the referenced Figma frame. Self-contained, takes no props, wired into
 * no route.
 *
 * Colour note: the frame's palette (a charcoal panel with rust buttons) has no
 * equivalent in this repo's semantic tokens, and adding one would mean editing
 * `src/app/styles/app.css`. The literal values below are therefore a
 * deliberate, one-file exception for this smoke test — not a pattern to copy.
 * Likewise the frame is set in Inter, which this repo does not load, so the
 * repo's own family-as-weight convention is used at the frame's sizes.
 */

const ICON_DIR = "/images/test-card";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[254px] rounded-lg bg-[#1f1f1f] px-5 py-5 font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold">UI magician Agent</span>
      <img
        src={`${ICON_DIR}/settings-gear.png`}
        alt="Settings"
        width={14}
        height={16}
      />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <img
        src={`${ICON_DIR}/chevron-summary.png`}
        alt=""
        width={8}
        height={5}
      />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
      <img
        src={`${ICON_DIR}/chevron-section.png`}
        alt=""
        width={12}
        height={8}
      />
      <span className="font-primary-bold text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-[28px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      <label htmlFor="test-card-token">Personal Access Token</label>
      <img
        src={`${ICON_DIR}/info-token.png`}
        alt="More information about the personal access token"
        width={15}
        height={15}
      />
    </div>
    <input
      id="test-card-token"
      name="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-[36px] w-[211px] rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#737470]"
    />

    <div className="mt-[11px] flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a3a3a2]">
      <label htmlFor="test-card-url">Design URL</label>
      <img
        src={`${ICON_DIR}/info-url.png`}
        alt="More information about the design URL"
        width={15}
        height={15}
      />
    </div>
    <input
      id="test-card-url"
      name="test-card-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b5b5b5] placeholder:text-[#71726e]"
    />

    <div className="mt-[23px] flex gap-4 pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

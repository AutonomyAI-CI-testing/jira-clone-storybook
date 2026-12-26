import cx from "classix";

// This card reproduces a Figma frame whose palette — a near-black panel, olive
// inputs, burnt-orange buttons and four separate greys — has no equivalent in
// this app's semantic token contract, so its colours are kept here as literals.
// They are the frame's own values, not theme tokens: swap them in one place if
// this ever becomes a themed surface.
const cardClass =
  "flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5 font-primary-bold text-[#b5b5b5]";
const headerClass = "flex items-center justify-between text-xs";
const summaryClass = "mt-4 flex items-center gap-2 text-2xs text-[#8b9291]";
const sectionClass = "mt-16 flex items-center gap-2 text-xs text-[#b2b2b1]";
const fieldClass = "flex items-center gap-4 text-2xs text-[#a4a4a3]";
const inputClass =
  "mt-3 h-9 w-full bg-[#272822] px-5 text-2xs text-[#b0b0b0] placeholder:text-[#737470]";
const buttonClass = "h-9 w-[85px] rounded bg-[#843a17] text-2xs text-[#8c8078]";

const icons = {
  settings: "/images/test-card/settings.png",
  chevronSmall: "/images/test-card/chevron-small.png",
  chevron: "/images/test-card/chevron.png",
  infoToken: "/images/test-card/info-token.png",
  infoUrl: "/images/test-card/info-url.png",
};

export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className={cardClass}>
      <div className={headerClass}>
        <h2>UI magician Agent</h2>
        <button type="button" aria-label="Settings">
          <img src={icons.settings} alt="" width={14} height={16} />
        </button>
      </div>

      <div className={summaryClass}>
        <img
          src={icons.chevronSmall}
          alt=""
          aria-hidden="true"
          width={8}
          height={5}
        />
        <span>From entire frame to a singl...</span>
      </div>

      <h3 className={sectionClass}>
        <img
          src={icons.chevron}
          alt=""
          aria-hidden="true"
          width={12}
          height={8}
        />
        <span>Add New Design</span>
      </h3>

      <div className="mt-7">
        <div className={fieldClass}>
          <label htmlFor="test-card-token">Personal Access Token</label>
          <img
            src={icons.infoToken}
            alt=""
            aria-hidden="true"
            width={15}
            height={15}
          />
        </div>
        <input
          id="test-card-token"
          className={cx(inputClass, "border border-[#a5adad]")}
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
        />
      </div>

      <div className="mt-3">
        <div className={fieldClass}>
          <label htmlFor="test-card-url">Design URL</label>
          <img
            src={icons.infoUrl}
            alt=""
            aria-hidden="true"
            width={15}
            height={15}
          />
        </div>
        <input
          id="test-card-url"
          className={cx(inputClass, "border-2 border-[#929291]")}
          placeholder="https://www.figma.com/file/:"
        />
      </div>

      <div className="mt-5 flex justify-end gap-4">
        <button type="button" className={buttonClass}>
          Awesome
        </button>
        <button type="button" className={buttonClass}>
          Prepare
        </button>
      </div>

      <h3 className="mt-11 text-xs text-[#b0b0b0]">Recent Breakdowns</h3>
    </div>
  );
};

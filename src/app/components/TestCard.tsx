import cx from "classix";

// Values come straight from the Figma frame (the full value table lives in the
// task plan). They are kept here as whole class strings so Tailwind's scanner
// still sees them.
const palette = {
  panel: "bg-[#000000]",
  cardTitle: "text-[#b5b5b5]",
  collapsed: "text-[#8b9291]",
  sectionTitle: "text-[#b2b2b1]",
  tokenLabel: "text-[#a4a4a3]",
  urlLabel: "text-[#a3a3a2]",
  tokenField:
    "border-[#a5adad] bg-[#272822] text-[#b5b5b5] placeholder:text-[#737470]",
  urlField:
    "border-[#929291] bg-[#272822] text-[#b5b5b5] placeholder:text-[#71726e]",
  button: "bg-[#843a17] text-[#8c8078]",
  listTitle: "text-[#b0b0b0]",
};

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className={cx("w-[254px] p-5 font-primary", palette.panel)}
    >
      <div className="flex items-center justify-between">
        <h2 className={cx("font-primary-bold text-sm", palette.cardTitle)}>
          UI magician Agent
        </h2>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          className="h-4 w-[14px]"
        />
      </div>

      <div className="mt-8 flex items-center gap-2">
        <img
          src="/images/test-card/chevron-collapsed.png"
          alt=""
          aria-hidden="true"
          className="h-[5px] w-2 shrink-0"
        />
        <span
          className={cx(
            "min-w-0 truncate font-primary-bold text-xs",
            palette.collapsed
          )}
        >
          From entire frame to a single component
        </span>
      </div>

      <div className="mt-16 flex items-center gap-2">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          aria-hidden="true"
          className="h-2 w-3 shrink-0"
        />
        <h3 className={cx("font-primary-bold text-sm", palette.sectionTitle)}>
          Add New Design
        </h3>
      </div>

      <div className="mt-10 flex items-center gap-5">
        <label
          htmlFor="test-card-token"
          className={cx("font-primary-bold text-xs", palette.tokenLabel)}
        >
          Personal Access Token
        </label>
        <img
          src="/images/test-card/info-token.png"
          alt="About the personal access token"
          title="About the personal access token"
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>

      <input
        id="test-card-token"
        name="token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(
          "mt-3 h-9 w-full border px-5 font-primary-bold text-2xs",
          palette.tokenField
        )}
      />

      <div className="mt-4 flex items-center gap-5">
        <label
          htmlFor="test-card-url"
          className={cx("font-primary-bold text-xs", palette.urlLabel)}
        >
          Design URL
        </label>
        <img
          src="/images/test-card/info-url.png"
          alt="About the design URL"
          title="About the design URL"
          className="h-[15px] w-[15px] shrink-0"
        />
      </div>

      <input
        id="test-card-url"
        name="url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={cx(
          "mt-3 h-[37px] w-full border-2 px-5 font-primary-bold text-2xs",
          palette.urlField
        )}
      />

      <div className="mt-14 flex gap-4 pl-6">
        <button
          type="button"
          className={cx(
            "h-[37px] w-[85px] rounded font-primary-bold text-xs",
            palette.button
          )}
        >
          Awesome
        </button>
        <button
          type="button"
          className={cx(
            "h-[37px] w-[85px] rounded font-primary-bold text-xs",
            palette.button
          )}
        >
          Prepare
        </button>
      </div>

      <h3 className={cx("mt-12 font-primary-bold text-sm", palette.listTitle)}>
        Recent Breakdowns
      </h3>
    </div>
  );
};

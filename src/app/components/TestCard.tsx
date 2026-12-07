const GEAR_PATH =
  "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z";

const INFO_PATH =
  "M11 7h2v2h-2zM11 11h2v6h-2zM12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z";

const CHEVRON_UP_PATH = "M1 5.5 4.5 2 8 5.5";

const ACTIONS = ["Awesome", "Prepare"];

type IconProps = {
  d: string;
  viewBox: string;
  className: string;
  /** Draw the path as a stroke rather than a fill — used for the chevrons. */
  stroked?: boolean;
};

function Icon({ d, viewBox, className, stroked = false }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      className={className}
      fill={stroked ? "none" : "currentColor"}
      stroke={stroked ? "currentColor" : "none"}
      strokeWidth={stroked ? 1.5 : undefined}
      strokeLinecap={stroked ? "round" : undefined}
      strokeLinejoin={stroked ? "round" : undefined}
    >
      <path d={d} />
    </svg>
  );
}

/**
 * Smoke-test card: a static reproduction of the "UI magician Agent" panel.
 * Self-contained and prop-less by design — nothing in the app renders it.
 */
export default function TestCard() {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#000000] px-5 pb-10 pt-5 font-[Inter,sans-serif] font-semibold"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <Icon
          d={GEAR_PATH}
          viewBox="0 0 24 24"
          className="h-4 w-[14px] text-[#b5b5b5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <Icon
          d={CHEVRON_UP_PATH}
          viewBox="0 0 9 7"
          className="h-[5px] w-2 text-[#8b9291]"
          stroked
        />
        <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <Icon
          d={CHEVRON_UP_PATH}
          viewBox="0 0 9 7"
          className="h-2 w-3 text-[#b2b2b1]"
          stroked
        />
        <h3 className="text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-[28px]">
        <label htmlFor="test-card-token" className="flex items-center gap-2">
          <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
            Personal Access Token
          </span>
          <Icon
            d={INFO_PATH}
            viewBox="0 0 24 24"
            className="h-[15px] w-[15px] text-[#a4a4a3]"
          />
        </label>
        <input
          id="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 block h-9 w-full border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#b5b5b5] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-[11px]">
        <label htmlFor="test-card-url" className="flex items-center gap-2">
          <span className="text-[11.5px] leading-[14px] text-[#a3a3a2]">
            Design URL
          </span>
          <Icon
            d={INFO_PATH}
            viewBox="0 0 24 24"
            className="h-[15px] w-[15px] text-[#a3a3a2]"
          />
        </label>
        <input
          id="test-card-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 block h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#b5b5b5] outline-none placeholder:text-[#71726e]"
        />
      </div>

      <div className="ml-6 mt-[22px] flex gap-[17px]">
        {ACTIONS.map((action) => (
          <button
            key={action}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
          >
            {action}
          </button>
        ))}
      </div>

      <h3 className="mt-[47px] text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

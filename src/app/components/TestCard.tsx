const GearIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    width="14"
    height="16"
    fill="none"
    stroke="#b5b5b5"
    strokeWidth="1.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="8" cy="8" r="2.2" />
    <path d="M8 1.6v1.6M8 12.8v1.6M1.6 8h1.6M12.8 8h1.6M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M12.5 3.5l-1.1 1.1M4.6 11.4l-1.1 1.1" />
  </svg>
);

const ChevronUpIcon = ({ width, height }: { width: number; height: number }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 10 6"
    width={width}
    height={height}
    fill="none"
    stroke="#b2b2b1"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 5 5 1l4 4" />
  </svg>
);

const InfoIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15">
    <circle
      cx="8"
      cy="8"
      r="7"
      fill="none"
      stroke="#a4a4a3"
      strokeWidth="1.2"
    />
    <circle cx="8" cy="4.9" r="0.9" fill="#a4a4a3" />
    <path
      d="M8 7.2v4.2"
      stroke="#a4a4a3"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

const fieldClassName =
  "h-9 w-full bg-[#272822] px-[19px] text-[11.5px] text-[#737470] outline-none";

export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-12 pt-5 font-primary text-[13.5px] leading-tight text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold">UI magician Agent</span>
        <GearIcon />
      </div>

      <div className="mt-4 flex items-center gap-3">
        <ChevronUpIcon width={8} height={5} />
        <span className="text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-2">
        <ChevronUpIcon width={12} height={8} />
        <span className="font-primary-bold text-[13.5px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-token"
        name="test-card-token"
        type="text"
        readOnly
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className={`mt-2 border border-[#a5adad] ${fieldClassName}`}
      />

      <div className="mt-3 flex items-center gap-2">
        <label
          htmlFor="test-card-design-url"
          className="text-[11.5px] text-[#a4a4a3]"
        >
          Design URL
        </label>
        <InfoIcon />
      </div>
      <input
        id="test-card-design-url"
        name="test-card-design-url"
        type="text"
        readOnly
        defaultValue="https://www.figma.com/file/:"
        className={`mt-2 h-[37px] border-2 border-[#929291] ${fieldClassName} text-[10.5px] text-[#71726e]`}
      />

      <div className="mt-9 flex justify-center gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <span className="mt-16 font-primary-bold text-[13.5px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

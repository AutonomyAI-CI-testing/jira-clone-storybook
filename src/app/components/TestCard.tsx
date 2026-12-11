const actionButtonClass =
  "h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

const actionLabels = ["Awesome", "Prepare"];

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] p-5 font-primary text-[13.5px] leading-[16.34px]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-[#b5b5b5]">UI magician Agent</span>
        <button
          type="button"
          aria-label="Settings"
          className="flex items-center justify-center"
        >
          <img
            src="/images/testcard-gear.png"
            alt=""
            width={14}
            height={16}
            className="h-4 w-[14px]"
          />
        </button>
      </div>

      {/* Collapsed summary */}
      <div className="mt-[18px] flex items-center gap-2">
        <img
          src="/images/testcard-chevron-sm.png"
          alt=""
          width={8}
          height={5}
          className="h-[5px] w-2"
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      {/* Section heading */}
      <div className="mt-[77px] flex items-center gap-2">
        <img
          src="/images/testcard-chevron-lg.png"
          alt=""
          width={12}
          height={8}
          className="h-2 w-3"
        />
        <span className="text-[#b2b2b1]">Add New Design</span>
      </div>

      {/* Personal Access Token */}
      <div className="mt-7 flex w-[211px] items-center justify-between">
        <label
          htmlFor="testElem-token"
          className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <img
          src="/images/testcard-info.png"
          alt=""
          width={15}
          height={15}
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        id="testElem-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] px-2 text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
      />

      {/* Design URL */}
      <div className="mt-3 flex w-[211px] items-center gap-2">
        <label
          htmlFor="testElem-url"
          className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <img
          src="/images/testcard-info-alt.png"
          alt=""
          width={15}
          height={15}
          className="h-[15px] w-[15px]"
        />
      </div>
      <input
        id="testElem-url"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] px-2 text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
      />

      {/* Actions */}
      <div className="mt-6 flex gap-4 pl-6">
        {actionLabels.map((label) => (
          <button key={label} type="button" className={actionButtonClass}>
            {label}
          </button>
        ))}
      </div>

      {/* Recent */}
      <h2 className="mt-11 text-[#b0b0b0]">Recent Breakdowns</h2>
    </div>
  );
};

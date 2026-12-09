/**
 * One-off smoke test: reproduces the attached Figma frame as a self-contained
 * card. It takes no props, holds no state and is wired into no route — it
 * exists only to check the design-to-preview flow end to end.
 *
 * The design's near-black and rust palette has no match in this repo's theme
 * tokens, so its hex values are written as arbitrary Tailwind values here.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-[#1C1D17] p-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <h2 className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </h2>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          width={14}
          height={16}
          className="mt-px"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <img
          src="/images/test-card/chevron-small.png"
          alt=""
          width={8}
          height={5}
        />
        <span className="font-primary-bold text-2xs text-[#8b9291]">
          From entire frame to a singl…
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-[11px]">
        <img src="/images/test-card/chevron.png" alt="" width={12} height={8} />
        <span className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px]">
        <div className="flex items-center justify-between">
          <label
            htmlFor="testElem-token"
            className="font-primary-bold text-2xs text-[#a4a4a3]"
          >
            Personal Access Token
          </label>
          <img
            src="/images/test-card/info.png"
            alt=""
            width={15}
            height={15}
          />
        </div>
        <input
          id="testElem-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[6px] h-9 w-full rounded-none border border-[#A5ADAD] bg-[#272822] px-[19px] font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-[11px]">
        <div className="flex items-center gap-2">
          <label
            htmlFor="testElem-design-url"
            className="font-primary-bold text-2xs text-[#a3a3a2]"
          >
            Design URL
          </label>
          <img
            src="/images/test-card/info-alt.png"
            alt=""
            width={15}
            height={15}
          />
        </div>
        <input
          id="testElem-design-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[7px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[20px] font-primary-bold text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-[23px] flex gap-[17px] pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

// Standalone reproduction of the "UI magician Agent" Figma frame, used as a
// smoke test. The frame's colours are written as literal values because none of
// them exist in the app's token set — see task/PLAN.md before reusing this
// component anywhere real.
const buttonLabels = ["Awesome", "Prepare"];

const InfoIcon = ({ src }: InfoIconProps): JSX.Element => (
  <img src={src} alt="" aria-hidden="true" className="h-[15px] w-[15px]" />
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1C1D17] px-5 pb-6 pt-5 font-primary-bold"
    >
      <div className="flex items-center justify-between">
        <span className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </span>
        <img
          src="/images/test-card/gear.png"
          alt="Settings"
          className="h-4 w-[14px]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-3">
        <img
          src="/images/test-card/chevron-sm.png"
          alt=""
          aria-hidden="true"
          className="h-[5px] w-2"
        />
        <span className="text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <img
          src="/images/test-card/chevron-md.png"
          alt=""
          aria-hidden="true"
          className="h-2 w-3"
        />
        <span className="text-[13.5px] leading-[16px] text-[#B2B2B1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-3">
        <label
          htmlFor="test-card-token"
          className="text-[11.5px] leading-[14px] text-[#A4A4A3]"
        >
          Personal Access Token
        </label>
        <InfoIcon src="/images/test-card/info-token.png" />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-[211px] border border-[#A5ADAD] bg-[#272822] pl-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-3 flex items-center gap-3">
        <label
          htmlFor="test-card-url"
          className="text-[11.5px] leading-[14px] text-[#A3A3A2]"
        >
          Design URL
        </label>
        <InfoIcon src="/images/test-card/info-url.png" />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-[211px] border-2 border-[#929291] bg-[#272822] pl-5 text-[10.5px] leading-[13px] text-[#71726E] placeholder:text-[#71726E]"
      />

      <div className="mt-5 flex justify-end gap-[17px]">
        {buttonLabels.map((label) => (
          <button
            key={label}
            type="button"
            className="h-[37px] w-[85px] rounded bg-[#843A17] text-[11.5px] leading-[14px] text-[#8C8078]"
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="mt-[45px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

interface InfoIconProps {
  src: string;
}

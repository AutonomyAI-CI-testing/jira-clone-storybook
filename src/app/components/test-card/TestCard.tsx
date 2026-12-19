// Smoke test: a static reproduction of the attached Figma frame.
// Colours are the frame's own literals rather than the repo's semantic tokens,
// because the frame is a fixed dark mock that maps to none of the six themes.
// Typography uses the repo's Circular Std Bold family (the frame's Inter is not
// loaded here); sizes stay at the frame's values.

interface FieldLabelProps {
  htmlFor: string;
  iconSrc: string;
  children: string;
}

const FieldLabel = ({
  htmlFor,
  iconSrc,
  children,
}: FieldLabelProps): JSX.Element => (
  <div className="flex items-center gap-3">
    <label
      htmlFor={htmlFor}
      className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
    >
      {children}
    </label>
    <img src={iconSrc} alt="" aria-hidden="true" width={15} height={15} />
  </div>
);

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-black px-5 pt-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </h1>
        <button type="button" aria-label="Settings">
          <img
            src="/images/test-card/settings.png"
            alt=""
            aria-hidden="true"
            width={14}
            height={16}
          />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <img
          src="/images/test-card/chevron-hint.png"
          alt=""
          aria-hidden="true"
          width={8}
          height={5}
        />
        <span className="text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl…
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px] pl-[6px]">
        <img
          src="/images/test-card/chevron-section.png"
          alt=""
          aria-hidden="true"
          width={12}
          height={8}
        />
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px]">
        <FieldLabel
          htmlFor="test-card-token"
          iconSrc="/images/test-card/info-token.png"
        >
          Personal Access Token
        </FieldLabel>
        <input
          id="test-card-token"
          type="text"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-[18px] text-[11.5px] leading-[13.92px] text-[#737470] placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-[11px]">
        <FieldLabel
          htmlFor="test-card-url"
          iconSrc="/images/test-card/info-url.png"
        >
          Design URL
        </FieldLabel>
        <input
          id="test-card-url"
          type="text"
          placeholder="https://www.figma.com/file/:"
          className="mt-[11px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] leading-[12.71px] text-[#71726e] placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-[21px] flex items-center gap-[15px] pl-[23px]">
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

      <h2 className="mt-[45px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

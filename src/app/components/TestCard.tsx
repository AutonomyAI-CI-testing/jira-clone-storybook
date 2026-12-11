const ASSET_PATH = "/images/test-card";

/**
 * Smoke test: a static reproduction of the "UI magician Agent" settings frame.
 *
 * Takes no props and holds no state on purpose — the frame is a static panel and
 * this component exists only to be rendered in Storybook. Its controls are inert.
 */
export const TestCard = () => {
  return (
    <div
      id="testElem"
      className="w-[254px] bg-[#1C1D17] pb-[62px] [font-family:Inter,sans-serif]"
    >
      <img
        src={`${ASSET_PATH}/top-strip.png`}
        alt=""
        width={254}
        height={9}
        className="block h-[9px] w-full"
      />

      <div className="px-5 pt-[11px]">
        <div className="flex items-start justify-between">
          <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B5B5B5]">
            UI magician Agent
          </span>
          <img
            src={`${ASSET_PATH}/gear.png`}
            alt=""
            width={14}
            height={16}
            className="block"
          />
        </div>

        <div className="mt-[18px] flex items-center">
          <span className="flex w-5 shrink-0 items-center justify-center">
            <img
              src={`${ASSET_PATH}/chevron-collapse.png`}
              alt=""
              width={8}
              height={5}
              className="block"
            />
          </span>
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#8B9291]">
            From entire frame to a singl...
          </span>
        </div>

        <div className="mt-[77px] flex items-center">
          <span className="flex w-[23px] shrink-0 items-center justify-center">
            <img
              src={`${ASSET_PATH}/chevron-section.png`}
              alt=""
              width={12}
              height={8}
              className="block"
            />
          </span>
          <span className="text-[13.5px] font-semibold leading-[16.34px] text-[#B2B2B1]">
            Add New Design
          </span>
        </div>

        <div className="mt-[28px] flex items-center gap-4">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#A4A4A3]">
            Personal Access Token
          </span>
          <img
            src={`${ASSET_PATH}/info-token.png`}
            alt=""
            width={15}
            height={15}
            className="block"
          />
        </div>
        <input
          type="text"
          aria-label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-[11px] h-9 w-full border-2 border-[#A5ADAD] bg-[#272822] px-[17px] text-[11.5px] font-semibold text-[#737470] placeholder:text-[#737470]"
        />

        <div className="mt-[11px] flex items-center gap-4">
          <span className="text-[11.5px] font-semibold leading-[13.92px] text-[#A3A3A2]">
            Design URL
          </span>
          <img
            src={`${ASSET_PATH}/info-url.png`}
            alt=""
            width={15}
            height={15}
            className="block"
          />
        </div>
        <input
          type="text"
          aria-label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[18px] text-[10.5px] font-semibold text-[#71726E] placeholder:text-[#71726E]"
        />

        <div className="mt-[23px] flex justify-center gap-[17px]">
          <button
            type="button"
            className="h-[37px] w-[85px] rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
          >
            Awesome
          </button>
          <button
            type="button"
            className="h-[37px] w-[85px] rounded-[4px] bg-[#843A17] text-[11.5px] font-semibold text-[#8C8078]"
          >
            Prepare
          </button>
        </div>

        <div className="mt-[46px] text-[13.5px] font-semibold leading-[16.34px] text-[#B0B0B0]">
          Recent Breakdowns
        </div>
      </div>
    </div>
  );
};

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test fixture: a static reproduction of the "UI magician Agent" Figma
 * frame. Presentational only — it takes no props, holds no state and nothing on
 * it reacts to a click.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 font-primary text-2xs"
    >
      <div className="flex items-start justify-between">
        <span className="text-xs text-[#B5B5B5]">UI magician Agent</span>
        <button type="button" aria-label="Settings" className="text-[#B5B5B5]">
          <FiSettings size={16} aria-hidden />
        </button>
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <FiChevronUp size={10} aria-hidden className="shrink-0 text-[#8B9291]" />
        <span className="min-w-0 truncate text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[75px] flex items-center gap-2">
        <FiChevronUp size={12} aria-hidden className="shrink-0 text-[#B2B2B1]" />
        <span className="text-xs text-[#B2B2B1]">Add New Design</span>
      </div>

      <div className="mt-[28px] flex items-center gap-2">
        <label htmlFor="test-card-token" className="text-[#A4A4A3]">
          Personal Access Token
        </label>
        <FiInfo size={15} aria-hidden className="shrink-0 text-[#A4A4A3]" />
      </div>
      <input
        id="test-card-token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[10px] h-9 w-full border border-[#A5ADAD] bg-[#272822] px-5 text-[#737470] placeholder:text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-2">
        <label htmlFor="test-card-url" className="text-[#A3A3A2]">
          Design URL
        </label>
        <FiInfo size={15} aria-hidden className="shrink-0 text-[#A3A3A2]" />
      </div>
      <input
        id="test-card-url"
        placeholder="https://www.figma.com/file/:"
        className="mt-[9px] h-9 w-full border border-[#929291] bg-[#272822] px-5 text-[#71726E] placeholder:text-[#71726E]"
      />

      <div className="mt-[23px] flex justify-end gap-[17px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[#8C8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843A17] text-[#8C8078]"
        >
          Prepare
        </button>
      </div>

      <p className="mt-[47px] text-xs text-[#B0B0B0]">Recent Breakdowns</p>
    </div>
  );
};

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A standalone panel reproducing the "UI magician Agent" frame from Figma.
 *
 * Self-contained on purpose: it takes no props and nothing imports it, so it
 * can be rendered on its own without touching any existing file. The colours
 * come from the design rather than the app's semantic tokens, because the
 * frame is a one-off dark panel whose palette has no equivalent in the theme.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#262626] px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4">
          UI magician Agent
        </span>
        <FiSettings
          size={16}
          aria-hidden="true"
          className="shrink-0 text-[#c9c9c9]"
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <FiChevronUp
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
        />
        <span className="truncate font-primary-bold text-[11.5px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-20 flex items-center gap-2">
        <FiChevronUp
          size={16}
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-7">
        <div className="flex items-center gap-2">
          <span className="font-primary-bold text-[11.5px] text-[#a4a4a3]">
            Personal Access Token
          </span>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a4a4a3]"
          />
        </div>
        <input
          readOnly
          aria-label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-2.5 h-[36px] w-full rounded-none border border-[#a5adad] bg-[#272822] px-3 font-primary-bold text-[11.5px] text-[#737470] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-2.5">
        <div className="flex items-center gap-2">
          <span className="font-primary-bold text-[11.5px] text-[#a3a3a2]">
            Design URL
          </span>
          <FiInfo
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[#a3a3a2]"
          />
        </div>
        <input
          readOnly
          aria-label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-3 font-primary-bold text-[10.5px] text-[#71726e] outline-none placeholder:text-[#71726e]"
        />
      </div>

      <div className="mt-5 flex gap-4 pl-6">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

export default TestCard;

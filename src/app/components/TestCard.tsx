import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const ACTIONS = ["Awesome", "Prepare"] as const;

const actionClass =
  "h-9 w-[85px] rounded bg-[#843A17] text-2xs text-[#8c8078]";

const fieldClass =
  "mt-1.5 h-9 w-full bg-[#272822] px-[19px] text-2xs text-[#b5b5b5]";

// The panel's palette has no counterpart in the app's semantic tokens, and the
// design's own values are kept as arbitrary classes rather than new tokens.
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs">UI magician Agent</span>
      <FiSettings role="img" aria-label="Settings" size={16} />
    </div>

    <div className="mt-6 flex items-center gap-3 text-2xs text-[#8b9291]">
      <FiChevronUp aria-hidden="true" size={12} />
      <span>From entire frame to a singl...</span>
    </div>

    <div className="mt-14 flex items-center gap-3 text-[#b2b2b1]">
      <FiChevronUp aria-hidden="true" size={14} />
      <span className="font-primary-bold text-xs">Add New Design</span>
    </div>

    <div className="mt-6">
      <div className="flex items-center gap-2 text-2xs text-[#a4a4a3]">
        <label htmlFor="test-card-token">Personal Access Token</label>
        <FiInfo aria-hidden="true" size={15} />
      </div>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={`${fieldClass} border border-[#a5adad] placeholder:text-[#737470]`}
      />
    </div>

    <div className="mt-4">
      <div className="flex items-center gap-2 text-2xs text-[#a3a3a2]">
        <label htmlFor="test-card-url">Design URL</label>
        <FiInfo aria-hidden="true" size={15} />
      </div>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/:"
        className={`${fieldClass} border-2 border-[#929291] placeholder:text-[#71726e]`}
      />
    </div>

    <div className="mt-6 flex gap-4 pl-6">
      {ACTIONS.map((action) => (
        <button key={action} type="button" className={actionClass}>
          {action}
        </button>
      ))}
    </div>

    <h3 className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

import { FaChevronUp, FaCog, FaInfoCircle } from "react-icons/fa";

/**
 * Static replica of the "UI magician Agent" Figma frame
 * (node 2-2, 254x508 at 1x). Self-contained: no props, no behaviour.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black px-5 pt-5 font-primary text-[#b5b5b5]"
  >
    {/* Header */}
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-4">
        UI magician Agent
      </span>
      <button
        type="button"
        aria-label="Settings"
        className="flex h-4 w-4 items-center justify-center text-[#b5b5b5] hover:text-white"
      >
        <FaCog size={15} aria-hidden="true" />
      </button>
    </div>

    {/* Collapsible description */}
    <div className="mt-[18px] flex items-center gap-[9px]">
      <FaChevronUp
        size={8}
        aria-hidden="true"
        className="shrink-0 text-[#8b9291]"
      />
      <span className="min-w-0 truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Add New Design */}
    <div className="mt-[77px] flex items-center gap-[5px]">
      <FaChevronUp
        size={12}
        aria-hidden="true"
        className="shrink-0 text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7 flex items-center gap-[9px]">
      <label
        htmlFor="test-card-access-token"
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <FaInfoCircle
        size={15}
        role="img"
        aria-label="More information about the personal access token"
        className="text-[#a4a4a3]"
      />
    </div>
    <input
      id="test-card-access-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] leading-[14px] text-[#b5b5b5] placeholder:text-[#737470]"
    />

    {/* Design URL */}
    <div className="mt-3 flex items-center gap-[9px]">
      <label
        htmlFor="test-card-design-url"
        className="text-[11.5px] leading-[14px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <FaInfoCircle
        size={15}
        role="img"
        aria-label="More information about the design URL"
        className="text-[#a3a3a2]"
      />
    </div>
    <input
      id="test-card-design-url"
      type="url"
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] pl-5 text-[11.5px] leading-[14px] text-[#b5b5b5] placeholder:text-[#71726e]"
    />

    {/* Actions */}
    <div className="mt-[22px] flex justify-center gap-[17px]">
      <ActionButton label="Awesome" />
      <ActionButton label="Prepare" />
    </div>

    {/* Recent Breakdowns */}
    <h2 className="mt-[46px] font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const ActionButton = ({ label }: { label: string }): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078] hover:bg-[#9a4520]"
  >
    {label}
  </button>
);

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A self-contained reproduction of the "Add New Design" panel from the Test
 * Page Figma frame. It takes no props and holds no state: the frame shows a
 * static panel, so every string and value below is the design's own.
 *
 * This is a standalone smoke test of the design-to-component path, so it
 * carries the frame's literal colours and sizes instead of the app's semantic
 * design tokens. All of those literals are confined to this file.
 */

const labelClass =
  "font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]";

const fieldClass =
  "mt-[11px] h-[36px] w-full bg-[#272822] px-[19px] font-primary-bold " +
  "text-[11.5px] text-[#737470]";

const buttonClass =
  "h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] " +
  "text-[#8c8078]";

export const TestCard = () => (
  <div id="testElem" className="w-[254px] bg-black p-[20px] font-primary">
    <div className="flex items-start justify-between">
      <h2 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h2>
      <FiSettings size={16} className="shrink-0 text-[#b5b5b5]" aria-hidden />
    </div>

    <p className="mt-[18px] flex items-center gap-[5px] font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
      <FiChevronUp size={12} className="shrink-0" aria-hidden />
      {/* The frame draws this label truncated, so the ellipsis is its copy. */}
      <span className="truncate">From entire frame to a singl...</span>
    </p>

    <h3 className="mt-[77px] flex items-center gap-[5px] font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
      <FiChevronUp size={12} className="shrink-0" aria-hidden />
      Add New Design
    </h3>

    <div className="mt-[28px]">
      <div className="flex items-center gap-[20px]">
        <label htmlFor="test-card-token" className={labelClass}>
          Personal Access Token
        </label>
        <FiInfo size={15} className="shrink-0 text-[#a4a4a3]" aria-hidden />
      </div>
      <input
        id="test-card-token"
        readOnly
        defaultValue="figd_xxxxxxxxxxxxxxxxxx"
        className={`${fieldClass} border border-[#a5adad]`}
      />
    </div>

    <div className="mt-[11px]">
      <div className="flex items-center gap-[20px]">
        <label
          htmlFor="test-card-design-url"
          className="font-primary-bold text-[11.5px] leading-[14px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <FiInfo size={15} className="shrink-0 text-[#a3a3a2]" aria-hidden />
      </div>
      <input
        id="test-card-design-url"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className={
          `${fieldClass} mt-[10px] border-2 border-[#929291] ` +
          "placeholder:text-[10.5px] placeholder:text-[#71726e]"
        }
      />
    </div>

    <div className="mt-[23px] flex justify-end gap-[17px]">
      {["Awesome", "Prepare"].map((label) => (
        <button key={label} type="button" className={buttonClass}>
          {label}
        </button>
      ))}
    </div>

    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

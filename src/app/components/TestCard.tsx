import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";
import cx from "classix";

/**
 * A static, self-contained reproduction of the "UI magician Agent" Figma frame, used as a
 * smoke test that a design can be turned into a component and rendered.
 *
 * The frame's palette (near-black panel, rust buttons) has no equivalent in the app's
 * semantic design tokens, so this one file keeps the design's literal colours.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="min-h-[508px] w-[254px] bg-[#1e1e1e] px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <button type="button" aria-label="Open settings" className="text-[#b5b5b5]">
        <FiSettings size={16} aria-hidden />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp size={14} aria-hidden className="shrink-0 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-4 text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[72px] flex items-center gap-2">
      <FiChevronUp size={16} aria-hidden className="shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px]">
      <FieldLabel>Personal Access Token</FieldLabel>
      <input
        type="text"
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(
          FIELD_BASE,
          "mt-[12px] border border-[#a5adad] px-[19px] py-[11px] text-[11.5px] leading-4"
        )}
      />
    </div>

    <div className="mt-[11px]">
      <FieldLabel>Design URL</FieldLabel>
      <input
        type="text"
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className={cx(
          FIELD_BASE,
          "mt-[11px] border-2 border-[#929291] px-[18px] py-[10px] text-[10.5px] leading-4"
        )}
      />
    </div>

    <div className="ml-[23px] mt-[21px] flex gap-[15px]">
      {BUTTON_LABELS.map((label) => (
        <button key={label} type="button" className={BUTTON_CLASS}>
          {label}
        </button>
      ))}
    </div>

    <h2 className="mt-[45px] text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const FieldLabel = ({ children }: { children: string }): JSX.Element => (
  <span className="flex items-center gap-2 text-[11.5px] leading-4 text-[#a4a4a3]">
    {children}
    <FiInfo size={15} aria-hidden />
  </span>
);

const FIELD_BASE =
  "block w-full bg-[#272822] text-[#737470] placeholder:text-[#737470] focus:outline-none";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]";

const BUTTON_LABELS = ["Awesome", "Prepare"];

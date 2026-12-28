import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import cx from "classix";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

/**
 * Smoke-test component: a static rendering of the "UI magician Agent" panel from the
 * Figma frame. Self-contained — no props, no state, no data. The Figma's own colours are
 * written as arbitrary values because the repo's palette (Atlassian semantic tokens) has
 * no equivalents for this dark panel.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="box-border min-h-[508px] w-[254px] bg-[#1c1d17] px-5 pt-5 font-primary-bold"
  >
    {/* Header */}
    <div className="flex h-[16px] items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline
        aria-hidden="true"
        size={14}
        className="text-[#b5b5b5]"
      />
    </div>

    {/* Collapsed summary row */}
    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUp aria-hidden="true" size={10} className="text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    {/* Section heading */}
    <div className="mt-[75px] flex items-center gap-1.5">
      <IoChevronUp aria-hidden="true" size={13} className="text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    {/* Personal Access Token */}
    <div className="mt-7">
      <FieldLabel htmlFor="test-card-token" tone="text-[#a4a4a3]">
        Personal Access Token
      </FieldLabel>
      <input
        id="test-card-token"
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        className="mt-3 box-border h-[36px] w-[211px] rounded-none border border-[#a5adad] bg-[#272822] pl-[19px] text-[11.5px] leading-[13.92px] text-[#a4a4a3] outline-none placeholder:text-[#737470]"
      />
    </div>

    {/* Design URL */}
    <div className="mt-3">
      <FieldLabel htmlFor="test-card-url" tone="text-[#a3a3a2]">
        Design URL
      </FieldLabel>
      <input
        id="test-card-url"
        type="text"
        placeholder="https://www.figma.com/file/"
        className="mt-3 box-border h-[37px] w-[211px] rounded-none border-2 border-[#929291] bg-[#272822] pl-5 text-[10.5px] leading-[12.71px] text-[#a3a3a2] outline-none placeholder:text-[#71726e]"
      />
    </div>

    {/* Actions */}
    <div className="mt-6 flex justify-end gap-[17px]">
      {ACTION_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    {/* Footer heading */}
    <div className="mt-12 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

/** A field's caption plus the info glyph that sits beside it. */
const FieldLabel = ({
  htmlFor,
  tone,
  children,
}: FieldLabelProps): JSX.Element => (
  <div className="flex items-center gap-1.5">
    <label
      htmlFor={htmlFor}
      className={cx("text-[11.5px] leading-[13.92px]", tone)}
    >
      {children}
    </label>
    <IoInformationCircleOutline
      aria-hidden="true"
      size={15}
      className={tone}
    />
  </div>
);

interface FieldLabelProps {
  htmlFor: string;
  /** Text-colour class shared by the caption and its info glyph. */
  tone: string;
  children: React.ReactNode;
}

import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke test: a static rendering of the "UI magician Agent → Add New Design"
 * panel from the Figma frame. Nothing in the app imports it — it exists so the
 * frame can be rendered once and looked at. Colours and spacing follow the
 * frame's style guide as arbitrary Tailwind values, because the frame's hues
 * (near-black surfaces, rust buttons) have no semantic token.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#111111] px-5 py-5 font-primary-bold text-[13.5px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span>UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="flex items-center text-[#b5b5b5]"
      >
        <FiSettings aria-hidden size={16} />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2 text-[11.5px] text-[#8b9291]">
      <FiChevronUp aria-hidden size={12} className="shrink-0" />
      <span className="truncate">From entire frame to a single component</span>
    </div>

    <div className="mt-[75px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={12} className="shrink-0" />
      <span className="text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-7 flex flex-col gap-[10px]">
      <Field
        id="test-card-token"
        label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        emphasised={false}
      />
      <Field
        id="test-card-url"
        label="Design URL"
        placeholder="https://www.figma.com/file/:"
        emphasised
      />
    </div>

    <div className="ml-6 mt-5 flex gap-[17px]">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <div className="mt-12 text-[#b0b0b0]">Recent Breakdowns</div>
  </div>
);

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] font-primary-bold text-[#8c8078]";

const Field = ({
  id,
  label,
  placeholder,
  emphasised,
}: FieldProps): JSX.Element => (
  <div className="flex flex-col gap-[10px]">
    <div className="flex items-center gap-1.5 text-[11.5px] text-[#a4a4a3]">
      <label htmlFor={id}>{label}</label>
      <FiInfo aria-hidden size={15} />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "h-9 w-full bg-[#272822] px-2.5 text-[11.5px] font-primary-bold text-[#737470] placeholder:text-[#737470]",
        emphasised ? "border-2 border-[#929291]" : "border border-[#a5adad]"
      )}
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  /** The frame draws the second field with a heavier, lighter border. */
  emphasised: boolean;
}

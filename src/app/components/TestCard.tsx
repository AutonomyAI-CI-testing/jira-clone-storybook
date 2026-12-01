import { AiOutlineInfoCircle, AiOutlineSetting } from "react-icons/ai";
import { HiChevronUp } from "react-icons/hi";

const INPUT_CLASSES =
  "w-full rounded-md border border-[var(--DarkNeutral400)] bg-[var(--DarkNeutral250)] p-3 text-sm text-[var(--DarkNeutral1100)] placeholder:text-[var(--DarkNeutral700)]";

const BUTTON_CLASSES =
  "flex-1 rounded-md bg-[#b0491f] py-3.5 font-primary-bold text-sm text-white";

/**
 * Static reproduction of the "UI magician Agent" panel from the attached Figma
 * frame (task/attachments/1/1-figma.png). Smoke test only: no props, no state
 * and no behaviour — it exists to prove a design frame renders as a component.
 *
 * Colours come from the app's declared dark-ramp custom properties, so the
 * panel keeps the frame's dark look whichever theme is active. The two action
 * buttons keep the frame's literal rust, because no declared token is that
 * colour (the nearest is `--Orange700`).
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[508px] flex-col bg-[var(--DarkNeutral0)] px-10 py-12 font-primary text-[var(--DarkNeutral1100)]"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xl">UI magician Agent</h1>
      <button
        type="button"
        aria-label="Agent settings"
        className="text-[var(--DarkNeutral900)]"
      >
        <AiOutlineSetting size={26} aria-hidden />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2 text-sm text-[var(--DarkNeutral800)]">
      <HiChevronUp size={18} aria-hidden />
      <span className="max-w-[340px] truncate">
        From entire frame to a single component
      </span>
    </div>

    {/* The frame's empty band between the collapsed row and the form. */}
    <div className="h-24" />

    <section className="flex flex-col gap-5">
      <h2 className="flex items-center gap-3 font-primary-bold text-xl">
        <HiChevronUp size={22} aria-hidden />
        Add New Design
      </h2>

      <div className="flex flex-col gap-2">
        <label
          htmlFor="testElem-token"
          className="flex items-center gap-2 text-sm"
        >
          Personal Access Token
          <AiOutlineInfoCircle
            size={18}
            aria-hidden
            className="text-[var(--DarkNeutral800)]"
          />
        </label>
        <input
          id="testElem-token"
          type="text"
          readOnly
          placeholder="figd_xxxxxxxxxxxxxxxxxxxxx"
          className={INPUT_CLASSES}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="testElem-url" className="flex items-center gap-2 text-sm">
          Design URL
          <AiOutlineInfoCircle
            size={18}
            aria-hidden
            className="text-[var(--DarkNeutral800)]"
          />
        </label>
        <input
          id="testElem-url"
          type="text"
          readOnly
          placeholder="https://www.figma.com/file/"
          className={INPUT_CLASSES}
        />
      </div>

      <div className="flex gap-9">
        <button type="button" className={BUTTON_CLASSES}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASSES}>
          Prepare
        </button>
      </div>
    </section>

    {/* The frame's empty band above the second section heading. */}
    <div className="h-14" />

    <h2 className="font-primary-bold text-xl">Recent Breakdowns</h2>
  </div>
);

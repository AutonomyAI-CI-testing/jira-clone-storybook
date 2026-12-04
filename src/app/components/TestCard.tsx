import { useId } from "react";
import { LuChevronUp, LuInfo, LuSettings } from "react-icons/lu";

const ACTION_LABELS = ["Awesome", "Prepare"] as const;

const ACTION_CLASS =
  "h-9 w-[85px] cursor-pointer rounded bg-[var(--Orange800)] font-primary-bold text-2xs text-[var(--Neutral600)]";

/**
 * Static reproduction of the "UI magician Agent" frame from the shared Figma
 * file (254 x 508). A self-contained smoke-test fixture: no props, no
 * behaviour, and not wired into any route.
 *
 * The frame's own palette (#272822 fields, #843a17 buttons) sits outside the
 * design system, so every colour below is the closest token the repo declares.
 */
export const TestCard = (): JSX.Element => {
  const tokenFieldId = useId();
  const urlFieldId = useId();

  return (
    <div
      id="testElem"
      className="flex w-[254px] flex-col bg-black px-5 pb-5 pt-5 text-[var(--Neutral400)]"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-sm leading-4">
          UI magician Agent
        </span>
        <LuSettings size={16} aria-hidden="true" />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <LuChevronUp
          size={12}
          aria-hidden="true"
          className="text-[var(--DarkNeutral700)]"
        />
        <span className="font-primary-bold text-2xs text-[var(--DarkNeutral700)]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-16 flex items-center gap-1">
        <LuChevronUp size={16} aria-hidden="true" />
        <span className="font-primary-bold text-sm leading-4">
          Add New Design
        </span>
      </div>

      <div className="mt-7 flex items-center gap-3">
        <label htmlFor={tokenFieldId} className="font-primary-bold text-2xs">
          Personal Access Token
        </label>
        <LuInfo size={15} aria-hidden="true" />
      </div>
      <input
        id={tokenFieldId}
        type="text"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-3 h-9 w-full border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-5 text-2xs placeholder:text-[var(--DarkNeutral700)]"
      />

      <div className="mt-3 flex items-center gap-3">
        <label htmlFor={urlFieldId} className="font-primary-bold text-2xs">
          Design URL
        </label>
        <LuInfo size={15} aria-hidden="true" />
      </div>
      <input
        id={urlFieldId}
        type="text"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-9 w-full border-2 border-[var(--Neutral500)] bg-[var(--DarkNeutral200)] px-5 text-2xs placeholder:text-[var(--DarkNeutral700)]"
      />

      <div className="mt-6 flex justify-end gap-4">
        {ACTION_LABELS.map((label) => (
          <button key={label} type="button" className={ACTION_CLASS}>
            {label}
          </button>
        ))}
      </div>

      <span className="mt-11 font-primary-bold text-sm leading-4">
        Recent Breakdowns
      </span>
    </div>
  );
};

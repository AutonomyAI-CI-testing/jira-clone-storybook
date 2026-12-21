import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

const TOKEN_PLACEHOLDER = "figd_xxxxxxxxxxxxxxxxxx";
const DESIGN_URL_PLACEHOLDER = "https://www.figma.com/file/:";

/**
 * Smoke-test card built from the "UI magician Agent" Figma frame.
 * Self-contained on purpose: no props, no state, no data, no handlers.
 * Colours are the frame's own literals because no semantic token matches the
 * warm near-black + brown-orange palette, and the token files are off-limits
 * for this change.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] rounded-md bg-[#1c1d17] px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h1 className="font-primary-bold text-xs text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <FiSettings aria-hidden="true" className="h-4 w-[14px] text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden="true" className="h-2 w-2 text-[#8b9291]" />
      <p className="truncate font-primary-bold text-2xs text-[#8b9291]">
        From entire frame to a singl...
      </p>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden="true" className="h-3 w-3 text-[#b2b2b1]" />
      <h2 className="font-primary-bold text-xs text-[#b2b2b1]">Add New Design</h2>
    </div>

    <div className="mt-7 flex flex-col gap-3">
      <Field
        id="test-card-access-token"
        label="Personal Access Token"
        placeholder={TOKEN_PLACEHOLDER}
      />
      <Field
        id="test-card-design-url"
        label="Design URL"
        placeholder={DESIGN_URL_PLACEHOLDER}
        variant="emphasized"
      />
    </div>

    <div className="mt-[22px] flex gap-[17px]">
      <CardButton>Awesome</CardButton>
      <CardButton>Prepare</CardButton>
    </div>

    <h2 className="mt-[47px] font-primary-bold text-xs text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
  variant?: "default" | "emphasized";
}

const Field = ({ id, label, placeholder, variant = "default" }: FieldProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="font-primary-bold text-2xs text-[#a4a4a3]">
        {label}
      </label>
      <FiInfo aria-hidden="true" className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={cx(
        "h-9 w-full bg-[#272822] px-4 font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470]",
        variant === "emphasized"
          ? "border-2 border-[#929291]"
          : "border border-[#a5adad]"
      )}
    />
  </div>
);

interface CardButtonProps {
  children: string;
}

const CardButton = ({ children }: CardButtonProps) => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078] hover:bg-[#96441c] active:bg-[#6f3013]"
  >
    {children}
  </button>
);

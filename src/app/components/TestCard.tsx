import cx from "classix";
import { MdInfoOutline, MdKeyboardArrowUp, MdSettings } from "react-icons/md";

/**
 * Self-contained panel rendered from a Figma frame ("UI magician Agent").
 * It takes no props and holds no state: a static smoke test of the design-to-component path.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] pb-8 font-primary-bold text-[#b0b0b0]"
  >
    <div className="h-[9px] w-full bg-[#24251E]" />

    <div className="flex items-center justify-between px-5 pt-3">
      <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Open settings"
        className="text-[#b5b5b5]"
      >
        <MdSettings size={16} aria-hidden="true" />
      </button>
    </div>

    <div className="mt-4 flex items-center gap-2 px-5 text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <MdKeyboardArrowUp size={8} aria-hidden="true" />
      <span className="truncate">From entire frame to a singl...</span>
    </div>

    <div className="mt-[76px] flex items-center gap-[7px] px-5 text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <MdKeyboardArrowUp size={12} aria-hidden="true" />
      <h2>Add New Design</h2>
    </div>

    <FieldLabel htmlFor={TOKEN_FIELD_ID} text="Personal Access Token" />
    <div className="mt-3 px-5">
      <input
        id={TOKEN_FIELD_ID}
        type="text"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className={cx(fieldClassName, "border border-[#A5ADAD]")}
      />
    </div>

    <FieldLabel htmlFor={URL_FIELD_ID} text="Design URL" />
    <div className="mt-3 px-5">
      <input
        id={URL_FIELD_ID}
        type="text"
        readOnly
        placeholder="https://www.figma.com/file/:"
        className={cx(
          fieldClassName,
          "h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] placeholder:text-[#71726e]"
        )}
      />
    </div>

    <div className="mt-6 flex justify-center gap-4 px-5">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-12 px-5 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

const FieldLabel = ({ htmlFor, text }: FieldLabelProps): JSX.Element => (
  <div className="mt-7 flex items-center gap-3 px-5">
    <label htmlFor={htmlFor} className={labelClassName}>
      {text}
    </label>
    <MdInfoOutline size={15} aria-hidden="true" />
  </div>
);

interface FieldLabelProps {
  htmlFor: string;
  text: string;
}

const TOKEN_FIELD_ID = "test-card-personal-access-token";
const URL_FIELD_ID = "test-card-design-url";

const labelClassName = "text-[11.5px] leading-[13.92px] text-[#a4a4a3]";

const fieldClassName =
  "h-9 w-full bg-[#272822] px-[19px] text-[11.5px] leading-[13.92px] text-[#b0b0b0] outline-none placeholder:text-[#737470]";

const buttonClassName =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

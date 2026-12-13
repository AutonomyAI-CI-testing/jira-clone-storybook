import cx from "classix";
import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Smoke-test card reproduced from the "UI magician Agent" Figma frame.
 *
 * The frame's palette (near-black panel, orange buttons, grey-on-grey fields) has no
 * equivalent in the app's semantic tokens, so the card uses those literal values on
 * purpose. Spacing and typography are approximations of the frame.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="w-[254px] bg-[#1c1c1c] px-5 py-5 font-primary text-[13.5px] leading-[16.34px] text-[#b5b5b5]"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold">UI magician Agent</span>
      <button
        type="button"
        aria-label="Settings"
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#b5b5b5] hover:bg-white/10"
      >
        <FiSettings aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp
        aria-hidden="true"
        className="h-2 w-2 shrink-0 text-[#8b9291]"
      />
      <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[62px] h-px w-full bg-[#3a3a3a]" />

    <div className="mt-[15px] flex items-center gap-[9px]">
      <FiChevronUp
        aria-hidden="true"
        className="h-3 w-3 shrink-0 text-[#b2b2b1]"
      />
      <span className="font-primary-bold text-[#b2b2b1]">Add New Design</span>
    </div>

    <div className="mt-[28px]">
      <Field
        label="Personal Access Token"
        value="figd_xxxxxxxxxxxxxxxxxx"
        inputClassName="h-[36px] border border-[#a5adad] text-[11.5px] leading-[13.92px] text-[#737470]"
      />
    </div>

    <div className="mt-[11px]">
      <Field
        label="Design URL"
        value="https://www.figma.com/file/:"
        inputClassName="h-[37px] border-2 border-[#929291] text-[10.5px] leading-[12.71px] text-[#71726e]"
      />
    </div>

    <div className="mt-[21px] flex gap-4 pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <div className="mt-[48px] font-primary-bold text-[#b0b0b0]">
      Recent Breakdowns
    </div>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
  inputClassName: string;
}

const Field = ({ label, value, inputClassName }: FieldProps) => (
  <div>
    <div className="flex items-center gap-2">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <FiInfo
        aria-hidden="true"
        className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
      />
    </div>
    <input
      type="text"
      readOnly
      defaultValue={value}
      aria-label={label}
      className={cx(
        "mt-3 w-full bg-[#272822] px-[19px] font-primary",
        inputClassName
      )}
    />
  </div>
);

import { IoChevronUpOutline } from "react-icons/io5";
import { MdOutlineInfo, MdOutlineSettings } from "react-icons/md";

/**
 * Static recreation of the "UI magician Agent" panel from the referenced Figma
 * frame. Self-contained and prop-less: it draws the frame's layout with Tailwind
 * classes and carries no behaviour, so it can be dropped anywhere as a smoke test.
 *
 * The frame's palette sits outside this project's semantic token set, so the
 * colours are approximated with arbitrary values and the copy is verbatim.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex h-[508px] w-[254px] flex-col bg-black px-5 py-5 font-primary"
  >
    <div className="flex items-center justify-between">
      <h3 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b5b5b5]">
        UI magician Agent
      </h3>
      <MdOutlineSettings aria-hidden className="h-4 w-4 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUpOutline aria-hidden className="h-2.5 w-2.5 text-[#8b9291]" />
      <span className="truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <IoChevronUpOutline aria-hidden className="h-3 w-3 text-[#b2b2b1]" />
      <h3 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
        Add New Design
      </h3>
    </div>

    <Field
      id="test-card-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
    />

    <Field
      id="test-card-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
    />

    <div className="mt-[23px] flex items-center gap-4 pl-6">
      {["Awesome", "Prepare"].map((action) => (
        <button key={action} type="button" className={actionClassName}>
          {action}
        </button>
      ))}
    </div>

    <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
      Recent Breakdowns
    </h3>
  </div>
);

const actionClassName =
  "h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]";

const Field = ({ id, label, placeholder }: FieldProps) => (
  <div className="mt-[11px] flex flex-col">
    <div className="flex items-center gap-2">
      <label
        htmlFor={id}
        className="text-[11.5px] leading-[14px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <MdOutlineInfo aria-hidden className="h-[15px] w-[15px] text-[#a4a4a3]" />
    </div>
    <input
      id={id}
      placeholder={placeholder}
      className="mt-[11px] h-[36px] w-[211px] border border-[#a5adad] bg-[#272822] px-3 font-primary text-[11.5px] leading-[14px] text-[#737470] outline-none placeholder:text-[#737470]"
    />
  </div>
);

interface FieldProps {
  id: string;
  label: string;
  placeholder: string;
}

import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * A static replica of the "UI magician Agent" frame from the Test Page design.
 * It exists as a rendering smoke test: it takes no props, holds no state, and
 * nothing on it is wired up.
 *
 * Colours and type sizes are the frame's own literal values rather than the
 * repo's semantic tokens, because the frame's dark olive palette sits outside
 * the token layer.
 */
export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="min-h-[508px] w-[254px] bg-[#1c1d17] p-5 text-[13.5px] font-semibold leading-[16.34px] [font-family:Inter,system-ui,sans-serif]"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[#b5b5b5]">UI magician Agent</h2>
        <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2 text-[#8b9291]">
        <FiChevronUp aria-hidden size={12} />
        <span className="text-[11.5px] leading-[13.92px]">
          From entire frame to a singl...
        </span>
      </div>

      <h3 className="mt-[77px] flex items-center gap-1.5 text-[#b2b2b1]">
        <FiChevronUp aria-hidden size={14} />
        <span>Add New Design</span>
      </h3>

      <div className="mt-7 flex flex-col gap-2.5">
        <Field
          label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          borderClassName="border border-[#a5adad]"
        />
        <Field
          label="Design URL"
          placeholder="https://www.figma.com/file/:"
          borderClassName="border-2 border-[#929291]"
        />
      </div>

      <div className="mt-[18px] flex justify-center gap-[15px]">
        <CardButton>Awesome</CardButton>
        <CardButton>Prepare</CardButton>
      </div>

      <h3 className="mt-[46px] text-[#b0b0b0]">Recent Breakdowns</h3>
    </div>
  );
};

interface FieldProps {
  label: string;
  placeholder: string;
  /** The frame gives each field its own frame weight: a hairline, then a heavier one. */
  borderClassName: string;
}

const Field = ({
  label,
  placeholder,
  borderClassName,
}: FieldProps): JSX.Element => {
  return (
    <label className="flex flex-col gap-2.5">
      <span className="flex items-center gap-2 text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
        <FiInfo aria-hidden size={15} />
      </span>
      <input
        type="text"
        readOnly
        placeholder={placeholder}
        className={`w-full bg-[#272822] px-5 py-3 text-[11.5px] font-semibold leading-[13.92px] text-[#737470] placeholder:text-[#737470] ${borderClassName}`}
      />
    </label>
  );
};

interface CardButtonProps {
  children: string;
}

const CardButton = ({ children }: CardButtonProps): JSX.Element => {
  return (
    <button
      type="button"
      className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] font-semibold leading-[13.92px] text-[#8c8078]"
    >
      {children}
    </button>
  );
};

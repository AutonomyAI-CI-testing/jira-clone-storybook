import cx from "classix";
import { BiChevronUp } from "react-icons/bi";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

/**
 * A self-contained reproduction of the "UI magician Agent" panel from the
 * attached Figma frame. It takes no props, holds no state and is wired to
 * nothing: the fields are read-only and the buttons do nothing.
 */
export const TestCard = () => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-black p-5 font-primary-bold"
  >
    <div className="flex items-start justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline className="shrink-0 text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <BiChevronUp className="shrink-0 text-[#8b9291]" size={12} />
      <span className="min-w-0 truncate text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a single component
      </span>
    </div>

    <div className="mt-20 flex items-center gap-[5px]">
      <BiChevronUp className="shrink-0 text-[#b2b2b1]" size={14} />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <PanelField
      className="mt-7"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      fieldClassName="h-9 border border-[#a5adad] text-[11.5px]"
    />

    <PanelField
      className="mt-[11px]"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      fieldClassName="h-[37px] border-2 border-[#929291] text-[10.5px]"
    />

    <div className="mt-5 flex gap-[17px] pl-6">
      <PanelButton>Awesome</PanelButton>
      <PanelButton>Prepare</PanelButton>
    </div>

    <p className="mt-12 text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const PanelField = ({
  className,
  label,
  placeholder,
  fieldClassName,
}: PanelFieldProps) => (
  <div className={className}>
    <div className="flex items-center gap-2">
      <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">
        {label}
      </span>
      <IoInformationCircleOutline
        className="shrink-0 text-[#a4a4a3]"
        size={15}
      />
    </div>
    <input
      readOnly
      aria-label={label}
      placeholder={placeholder}
      className={cx(
        "mt-3 w-full bg-[#272822] px-[19px] font-primary text-[#737470] placeholder:text-[#737470]",
        fieldClassName
      )}
    />
  </div>
);

const PanelButton = ({ children }: PanelButtonProps) => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded bg-[#843a17] text-[11.5px] text-[#8c8078]"
  >
    {children}
  </button>
);

interface PanelFieldProps {
  className: string;
  label: string;
  placeholder: string;
  fieldClassName: string;
}

interface PanelButtonProps {
  children: string;
}

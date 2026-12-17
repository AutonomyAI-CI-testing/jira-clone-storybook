import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

type FieldVariant = "token" | "url";

const FIELD_INPUT_STYLES: Record<FieldVariant, string> = {
  token:
    "h-9 border border-[#a5adad] text-[11.5px] placeholder:text-[11.5px] placeholder:text-[#737470]",
  url: "h-[37px] border-2 border-[#929291] text-[10.5px] placeholder:text-[10.5px] placeholder:text-[#71726e]",
};

export const TestCard = (): JSX.Element => (
  <div id="testElem" className="w-[254px] bg-[#1c1d17] px-5 pt-5 pb-[62px]">
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden size={10} className="text-[#8b9291]" />
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-1.5">
      <FiChevronUp aria-hidden size={14} className="text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-[28px]"
      id="testElem-personal-access-token"
      label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      variant="token"
    />
    <Field
      className="mt-[11px]"
      id="testElem-design-url"
      label="Design URL"
      placeholder="https://www.figma.com/file/:"
      variant="url"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
      >
        Awesome
      </button>
      <button
        type="button"
        className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] text-[#8c8078]"
      >
        Prepare
      </button>
    </div>

    <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </p>
  </div>
);

const Field = ({ className, id, label, placeholder, variant }: FieldProps) => (
  <div className={className}>
    <div className="mb-3 flex items-center gap-3">
      <label
        htmlFor={id}
        className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        {label}
      </label>
      <FiInfo aria-hidden size={15} className="text-[#a4a4a3]" />
    </div>
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      className={`w-full bg-[#272822] px-[19px] text-[#d0cfc9] ${FIELD_INPUT_STYLES[variant]}`}
    />
  </div>
);

interface FieldProps {
  className: string;
  id: string;
  label: string;
  placeholder: string;
  variant: FieldVariant;
}

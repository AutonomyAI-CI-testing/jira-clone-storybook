import { LuInfo } from "react-icons/lu";
import { MdKeyboardArrowUp, MdSettings } from "react-icons/md";

const PANEL_CLASS =
  "min-h-[508px] w-[254px] rounded bg-[#1C1D17] px-5 py-5 font-primary-bold";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[14px] text-[#8C8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div id="testElem" className={PANEL_CLASS}>
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-[13.5px] leading-[16px] text-[#B5B5B5]">
          UI magician Agent
        </h2>
        <MdSettings size={16} aria-hidden="true" className="text-[#B5B5B5]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <MdKeyboardArrowUp
          size={12}
          aria-hidden="true"
          className="shrink-0 text-[#8B9291]"
        />
        <span className="truncate text-[11.5px] leading-[14px] text-[#8B9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[76px] flex items-center gap-2">
        <MdKeyboardArrowUp
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#B2B2B1]"
        />
        <h3 className="text-[13.5px] leading-[16px] text-[#B2B2B1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-[28px]">
        <FieldLabel label="Personal Access Token" />
        <input
          type="text"
          aria-label="Personal Access Token"
          placeholder="figd_xxxxxxxxxxxxxxxxxx"
          className="mt-3 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#B5B5B5] outline-none placeholder:text-[#737470]"
        />
      </div>

      <div className="mt-3">
        <FieldLabel label="Design URL" />
        <input
          type="text"
          aria-label="Design URL"
          placeholder="https://www.figma.com/file/:"
          className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-5 text-[10.5px] leading-[13px] text-[#B5B5B5] outline-none placeholder:text-[#71726E]"
        />
      </div>

      <div className="mt-[23px] flex justify-center gap-4">
        <button type="button" className={BUTTON_CLASS}>
          Awesome
        </button>
        <button type="button" className={BUTTON_CLASS}>
          Prepare
        </button>
      </div>

      <h3 className="mt-[46px] text-[13.5px] leading-[16px] text-[#B0B0B0]">
        Recent Breakdowns
      </h3>
    </div>
  );
};

const FieldLabel = ({ label }: FieldLabelProps) => (
  <div className="flex items-center gap-3">
    <span className="text-[11.5px] leading-[14px] text-[#A4A4A3]">{label}</span>
    <LuInfo size={15} aria-hidden="true" className="shrink-0 text-[#A4A4A3]" />
  </div>
);

interface FieldLabelProps {
  label: string;
}

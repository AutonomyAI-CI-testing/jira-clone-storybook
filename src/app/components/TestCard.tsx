import cx from "classix";
import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const BUTTON_LABELS = ["Awesome", "Prepare"];

const FieldLabel = ({
  label,
  className,
}: {
  label: string;
  className?: string;
}): JSX.Element => (
  <div className={cx("flex items-center gap-4", className)}>
    <span className="text-[11.5px] leading-[14px] text-[#a4a4a3]">{label}</span>
    <IoInformationCircleOutline
      aria-hidden
      className="h-[15px] w-[15px] text-[#a4a4a3]"
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-[#1C1D17] px-5 pb-[62px] pt-5 font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-4 text-[#b5b5b5]">
        UI magician Agent
      </span>
      <IoSettingsOutline aria-hidden className="h-4 w-3.5 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <IoChevronUp aria-hidden className="h-[5px] w-2 text-[#8b9291]" />
      <span className="text-[11.5px] leading-[14px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <IoChevronUp aria-hidden className="h-2 w-3 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-4 text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <FieldLabel label="Personal Access Token" className="mt-[28px]" />

    <input
      type="text"
      readOnly
      aria-label="Personal Access Token"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full rounded-none border border-[#a5adad] bg-[#272822] px-[19px] text-[11.5px] leading-[14px] text-[#737470] placeholder:text-[#737470]"
    />

    <FieldLabel label="Design URL" className="mt-[11px]" />

    <input
      type="text"
      readOnly
      aria-label="Design URL"
      placeholder="https://www.figma.com/file/:"
      className="mt-[11px] h-[37px] w-full rounded-none border-2 border-[#929291] bg-[#272822] px-[19px] text-[10.5px] leading-[13px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-5 flex justify-end gap-4">
      {BUTTON_LABELS.map((label) => (
        <button
          key={label}
          type="button"
          className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[14px] text-[#8c8078]"
        >
          {label}
        </button>
      ))}
    </div>

    <span className="mt-[46px] text-[13.5px] leading-4 text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

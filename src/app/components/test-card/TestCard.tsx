import { IoChevronUpOutline, IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

const BUTTON_LABELS = ["Awesome", "Prepare"] as const;

// The frame is a standalone dark UI outside this app's token themes, so its
// palette goes in as arbitrary values rather than semantic tokens.
const BUTTON_CLASSES =
  "h-[37px] w-[85px] rounded-[4px] bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

const INPUT_CLASSES =
  "mt-3 w-full bg-[#272822] pl-[19px] text-[#737470] placeholder:text-[#737470]";

type FieldLabelProps = {
  htmlFor: string;
  children: string;
};

const FieldLabel = ({ htmlFor, children }: FieldLabelProps) => (
  <label htmlFor={htmlFor} className="mt-7 flex items-center gap-2">
    <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">{children}</span>
    <IoInformationCircleOutline aria-hidden className="h-[15px] w-[15px] text-[#a4a4a3]" />
  </label>
);

export const TestCard = () => (
  <div id="testElem" className="w-[254px] bg-[#000000] px-5 pt-5 pb-[62px] font-primary-bold">
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">UI magician Agent</span>
      <IoSettingsOutline aria-hidden className="h-4 w-4 text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px] pl-[3px]">
      <IoChevronUpOutline aria-hidden className="h-2 w-2 shrink-0 text-[#8b9291]" />
      <span className="min-w-0 truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[70px] flex items-center gap-[5px] pl-[6px]">
      <IoChevronUpOutline aria-hidden className="h-3 w-3 shrink-0 text-[#b2b2b1]" />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">Add New Design</span>
    </div>

    <FieldLabel htmlFor="test-card-token">Personal Access Token</FieldLabel>
    <input
      id="test-card-token"
      type="text"
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className={`${INPUT_CLASSES} h-9 border border-[#a5adad] text-[11.5px]`}
    />

    <FieldLabel htmlFor="test-card-design-url">Design URL</FieldLabel>
    <input
      id="test-card-design-url"
      type="text"
      placeholder="https://www.figma.com/file/:"
      className={`${INPUT_CLASSES} h-[37px] border-2 border-[#929291] text-[10.5px]`}
    />

    <div className="mt-[22px] ml-6 flex gap-[17px]">
      {BUTTON_LABELS.map((label) => (
        <button key={label} type="button" className={BUTTON_CLASSES}>
          {label}
        </button>
      ))}
    </div>

    <p className="mt-[46px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">Recent Breakdowns</p>
  </div>
);

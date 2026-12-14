import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

const BUTTON_CLASS =
  "h-[37px] w-[85px] rounded bg-[#843A17] font-primary-bold text-2xs text-[#8C8078]";

const CollapseRow = ({
  label,
  iconSize,
  className,
}: {
  label: string;
  iconSize: number;
  className: string;
}): JSX.Element => (
  <div className={`flex items-center gap-2 ${className}`}>
    <IoChevronUpOutline aria-hidden size={iconSize} className="shrink-0" />
    <span className="truncate font-primary-bold">{label}</span>
  </div>
);

const FieldLabel = ({ children }: { children: string }): JSX.Element => (
  <div className="flex items-center justify-between">
    <span className="font-primary-bold text-2xs text-[#A4A4A3]">{children}</span>
    <IoInformationCircleOutline
      aria-hidden
      className="h-4 w-4 text-[#A4A4A3]"
    />
  </div>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-16"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-xs text-[#B5B5B5]">
        UI magician Agent
      </span>
      <IoSettingsOutline aria-hidden className="h-4 w-4 text-[#B5B5B5]" />
    </div>

    <CollapseRow
      label="From entire frame to a singl..."
      iconSize={10}
      className="mt-4 text-2xs text-[#8B9291]"
    />

    <CollapseRow
      label="Add New Design"
      iconSize={12}
      className="mt-20 text-xs text-[#B2B2B1]"
    />

    <div className="mt-7">
      <FieldLabel>Personal Access Token</FieldLabel>
      <input
        aria-label="Personal Access Token"
        placeholder="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-2 h-9 w-full border border-[#A5ADAD] bg-[#272822] px-[19px] font-primary-bold text-2xs text-[#737470] placeholder:text-[#737470]"
      />
    </div>

    <div className="mt-3">
      <FieldLabel>Design URL</FieldLabel>
      <input
        aria-label="Design URL"
        placeholder="https://www.figma.com/file/:"
        className="mt-3 h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] font-primary-bold text-2xs text-[#71726E] placeholder:text-[#71726E]"
      />
    </div>

    <div className="mt-6 flex justify-center gap-4">
      <button type="button" className={BUTTON_CLASS}>
        Awesome
      </button>
      <button type="button" className={BUTTON_CLASS}>
        Prepare
      </button>
    </div>

    <span className="mt-12 font-primary-bold text-xs text-[#B0B0B0]">
      Recent Breakdowns
    </span>
  </div>
);

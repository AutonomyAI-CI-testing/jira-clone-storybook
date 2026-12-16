import {
  HiChevronUp,
  HiOutlineCog,
  HiOutlineInformationCircle,
} from "react-icons/hi";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#0a0a0a] font-primary text-[#b5b5b5]"
    >
      {/* Hairline strip that tops the frame's background layer */}
      <div className="h-[9px] w-full bg-[#151515]" />

      <div className="flex items-center justify-between px-5 pt-5">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px]">
          UI magician Agent
        </span>
        <HiOutlineCog aria-hidden className="h-4 w-[14px]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2 px-5">
        <HiChevronUp aria-hidden className="h-[5px] w-2 text-[#8b9291]" />
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2 px-5">
        <HiChevronUp aria-hidden className="h-2 w-3 text-[#b2b2b1]" />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] px-5">
        <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />
      </div>

      <div className="mt-[11px] px-5">
        <Field label="Design URL" value="https://www.figma.com/file/:" />
      </div>

      <div className="mt-[22px] flex items-center gap-[17px] pl-11">
        <PanelButton label="Awesome" />
        <PanelButton label="Prepare" />
      </div>

      <span className="mt-[47px] px-5 font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

const Field = (props: FieldProps): JSX.Element => {
  const { label, value } = props;

  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
          {label}
        </span>
        <HiOutlineInformationCircle
          aria-hidden
          className="h-[15px] w-[15px] text-[#a4a4a3]"
        />
      </div>
      <div className="mt-3 flex h-[36px] w-[211px] items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]">
          {value}
        </span>
      </div>
    </div>
  );
};

const PanelButton = (props: PanelButtonProps): JSX.Element => {
  const { label } = props;

  return (
    <button
      type="button"
      className="h-[37px] w-[85px] rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
    >
      {label}
    </button>
  );
};

interface FieldProps {
  label: string;
  value: string;
}

interface PanelButtonProps {
  label: string;
}

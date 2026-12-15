import cx from "classix";
import {
  IoChevronUpOutline,
  IoInformationCircleOutline,
} from "react-icons/io5";
import { RiSettings3Line } from "react-icons/ri";

const Field = ({
  label,
  value,
  className,
  inputClassName,
}: FieldProps): JSX.Element => (
  <div className={className}>
    <div className="flex items-center gap-5">
      <span className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
        {label}
      </span>
      <IoInformationCircleOutline
        aria-hidden
        className="shrink-0 text-[#a4a4a3]"
        size={15}
      />
    </div>
    <div
      className={cx(
        "mt-3 flex h-9 w-full items-center bg-[#272822] pl-[19px]",
        inputClassName
      )}
    >
      <span className="truncate text-[11.5px] leading-[13.92px]">{value}</span>
    </div>
  </div>
);

const CardButton = ({ label }: CardButtonProps): JSX.Element => (
  <button
    type="button"
    className="flex h-9 w-[85px] items-center justify-center rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {label}
  </button>
);

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-10 font-primary"
  >
    <div className="flex items-center justify-between">
      <span className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <RiSettings3Line aria-hidden className="text-[#b5b5b5]" size={16} />
    </div>

    <div className="mt-[18px] flex items-center gap-[9px]">
      <IoChevronUpOutline
        aria-hidden
        className="shrink-0 text-[#8b9291]"
        size={10}
      />
      <span className="truncate text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[75px] flex items-center gap-[5px]">
      <IoChevronUpOutline
        aria-hidden
        className="shrink-0 text-[#b2b2b1]"
        size={14}
      />
      <span className="text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <Field
      className="mt-7"
      label="Personal Access Token"
      value="figd_xxxxxxxxxxxxxxxxxx"
      inputClassName="border border-[#a5adad] text-[#737470]"
    />

    <Field
      className="mt-[11px]"
      label="Design URL"
      value="https://www.figma.com/file/:"
      inputClassName="border-2 border-[#929291] text-[#71726e]"
    />

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <CardButton label="Awesome" />
      <CardButton label="Prepare" />
    </div>

    <span className="mt-[47px] text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

interface FieldProps {
  label: string;
  value: string;
  className?: string;
  inputClassName?: string;
}

interface CardButtonProps {
  label: string;
}

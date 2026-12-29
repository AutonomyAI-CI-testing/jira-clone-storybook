import { BiChevronUp } from "react-icons/bi";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

const actionLabels = ["Awesome", "Prepare"];

const actionButtonClassName =
  "flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 pt-5 pb-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline
          aria-hidden="true"
          className="mt-px h-4 w-4 shrink-0 text-[#b5b5b5]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-[9px]">
        <BiChevronUp
          aria-hidden="true"
          className="h-2 w-2 shrink-0 text-[#8b9291]"
        />
        <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-[5px]">
        <BiChevronUp
          aria-hidden="true"
          className="h-2 w-3 shrink-0 text-[#b2b2b1]"
        />
        <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[27px] flex items-center gap-6">
        <label
          htmlFor="testCardPersonalAccessToken"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
        >
          Personal Access Token
        </label>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a4a4a3]"
        />
      </div>
      <input
        id="testCardPersonalAccessToken"
        type="text"
        readOnly
        value="figd_xxxxxxxxxxxxxxxxxx"
        className="mt-[11px] h-[36px] w-full border border-[#A5ADAD] bg-[#272822] px-[19px] font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]"
      />

      <div className="mt-[11px] flex items-center gap-6">
        <label
          htmlFor="testCardDesignUrl"
          className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
        >
          Design URL
        </label>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="h-[15px] w-[15px] shrink-0 text-[#a3a3a2]"
        />
      </div>
      <input
        id="testCardDesignUrl"
        type="text"
        readOnly
        value="https://www.figma.com/file/:"
        className="mt-[10px] h-[37px] w-full border-2 border-[#929291] bg-[#272822] px-[19px] font-primary-bold text-[10.5px] leading-[12.71px] text-[#71726e]"
      />

      <div className="mt-[22px] flex gap-[17px] pl-6">
        {actionLabels.map((label) => (
          <button key={label} type="button" className={actionButtonClassName}>
            {label}
          </button>
        ))}
      </div>

      <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  );
};

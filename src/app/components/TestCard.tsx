import { MdKeyboardArrowUp } from "react-icons/md";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex h-[508px] w-[254px] flex-col bg-[#000000] px-5 pt-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-sm text-[#b5b5b5]">
          UI magician Agent
        </span>
        <IoSettingsOutline
          aria-hidden="true"
          className="shrink-0 text-[#b5b5b5]"
          size={16}
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <MdKeyboardArrowUp
          aria-hidden="true"
          className="shrink-0 text-[#8b9291]"
          size={12}
        />
        <span className="min-w-0 truncate font-primary-bold text-xs text-[#8b9291]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <MdKeyboardArrowUp
          aria-hidden="true"
          className="shrink-0 text-[#b2b2b1]"
          size={12}
        />
        <span className="font-primary-bold text-sm text-[#b2b2b1]">
          Add New Design
        </span>
      </div>

      <div className="mt-[28px] flex items-center gap-3">
        <span className="font-primary-bold text-xs text-[#a4a4a3]">
          Personal Access Token
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a4a4a3]"
          size={15}
        />
      </div>
      <div className="mt-3 flex h-9 items-center border border-[#a5adad] bg-[#272822] px-[19px]">
        <span className="truncate font-primary-bold text-xs text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </span>
      </div>

      <div className="mt-[11px] flex items-center gap-3">
        <span className="font-primary-bold text-xs text-[#a3a3a2]">
          Design URL
        </span>
        <IoInformationCircleOutline
          aria-hidden="true"
          className="shrink-0 text-[#a3a3a2]"
          size={15}
        />
      </div>
      <div className="mt-3 flex h-9 items-center border-2 border-[#929291] bg-[#272822] px-5">
        <span className="truncate font-primary-bold text-2xs text-[#71726e]">
          https://www.figma.com/file/:
        </span>
      </div>

      <div className="mt-[22px] flex justify-center gap-[17px]">
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-[10px]">
          <span className="font-primary-bold text-xs text-[#8c8078]">
            Awesome
          </span>
        </div>
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] p-[10px]">
          <span className="font-primary-bold text-xs text-[#8c8078]">
            Prepare
          </span>
        </div>
      </div>

      <div className="mt-[47px]">
        <span className="font-primary-bold text-sm text-[#b0b0b0]">
          Recent Breakdowns
        </span>
      </div>
    </div>
  );
};

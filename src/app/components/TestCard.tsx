import { TbChevronUp, TbInfoCircle, TbSettings } from "react-icons/tb";

export const TestCard = () => (
  <div id="testElem">
    <div className="w-[254px] bg-[#0d0d0d] px-5 pb-16 pt-5">
      <div className="flex items-center justify-between">
        <p className="font-primary-bold text-xs text-[#b5b5b5]">
          UI magician Agent
        </p>
        <TbSettings size={16} className="shrink-0 text-[#9a9a9a]" />
      </div>

      <div className="mt-5 flex items-center gap-1.5">
        <TbChevronUp size={12} className="shrink-0 text-[#8b9291]" />
        <p className="truncate font-primary text-2xs text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-20 flex items-center gap-1.5">
        <TbChevronUp size={14} className="shrink-0 text-[#b2b2b1]" />
        <p className="font-primary-bold text-xs text-[#b2b2b1]">
          Add New Design
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <p className="font-primary text-2xs text-[#a4a4a3]">
          Personal Access Token
        </p>
        <TbInfoCircle size={15} className="shrink-0 text-[#a4a4a3]" />
      </div>

      <div className="mt-4 flex h-[36px] items-center border border-[#a5adad] bg-[#272822] px-4">
        <p className="truncate font-primary text-2xs text-[#737470]">
          figd_xxxxxxxxxxxxxxxxxx
        </p>
      </div>

      <div className="mt-2.5 flex items-center gap-3">
        <p className="font-primary text-2xs text-[#a3a3a2]">Design URL</p>
        <TbInfoCircle size={15} className="shrink-0 text-[#a3a3a2]" />
      </div>

      <div className="mt-3 flex h-[37px] items-center border-2 border-[#929291] bg-[#272822] px-4">
        <p className="truncate font-primary text-2xs text-[#71726e]">
          https://www.figma.com/file/:
        </p>
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]">
          Awesome
        </div>
        <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843a17] font-primary-bold text-2xs text-[#8c8078]">
          Prepare
        </div>
      </div>

      <p className="mt-12 font-primary-bold text-xs text-[#b0b0b0]">
        Recent Breakdowns
      </p>
    </div>
  </div>
);

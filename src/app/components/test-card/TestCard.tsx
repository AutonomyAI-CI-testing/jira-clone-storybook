import { BiChevronUp, BiInfoCircle } from "react-icons/bi";
import { IoSettingsOutline } from "react-icons/io5";

const inputClassName =
  "mt-3 w-full rounded border border-[#5c5c5c] bg-transparent px-4 py-4 font-primary text-base text-[#e6e6e6] placeholder:text-[#9e9e9e]";

const buttonClassName =
  "flex-1 rounded-md bg-[#b4460f] py-3 font-primary text-lg text-[#d99a6c]";

export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="w-[380px] bg-[#121212] px-8 pb-24 pt-10 font-primary text-[#e6e6e6]"
  >
    <div className="flex items-start justify-between gap-4">
      <h1 className="font-primary-bold text-xl">UI magician Agent</h1>
      <IoSettingsOutline size={26} aria-hidden="true" />
    </div>

    <div className="mt-8 flex items-center gap-2">
      <BiChevronUp size={20} aria-hidden="true" className="shrink-0" />
      <span className="truncate text-base">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-24 flex items-center gap-2">
      <BiChevronUp size={24} aria-hidden="true" className="shrink-0" />
      <h2 className="font-primary-bold text-2xl">Add New Design</h2>
    </div>

    <div className="mt-12">
      <div className="flex items-center gap-3">
        <label htmlFor="personal-access-token" className="text-base">
          Personal Access Token
        </label>
        <BiInfoCircle size={20} aria-hidden="true" />
      </div>
      <input
        id="personal-access-token"
        readOnly
        placeholder="figd_xxxxxxxxxxxxxxxxxxxx"
        className={inputClassName}
      />
    </div>

    <div className="mt-10">
      <div className="flex items-center gap-3">
        <label htmlFor="design-url" className="text-base">
          Design URL
        </label>
        <BiInfoCircle size={20} aria-hidden="true" />
      </div>
      <input
        id="design-url"
        readOnly
        placeholder="https://www.figma.com/file/"
        className={inputClassName}
      />
    </div>

    <div className="mt-12 flex gap-7">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-28 font-primary-bold text-xl">Recent Breakdowns</h2>
  </div>
);

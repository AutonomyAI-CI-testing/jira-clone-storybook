import { HiChevronUp, HiCog, HiInformationCircle } from "react-icons/hi";

/**
 * A static, self-contained mock of the "UI magician Agent" panel from the Figma
 * frame. It takes no props and holds no state: it exists to prove the path from
 * a design frame to something rendered on screen.
 *
 * The palette is the frame's own literal values rather than this app's semantic
 * tokens, because the panel mocks a different product's dark UI and is not a
 * themed surface of this app.
 */
const buttonClassName =
  "h-10 w-[87px] cursor-pointer rounded bg-[#843a17] text-[11.5px] leading-[13.92px] text-[#8c8078]";

export const TestCard = () => (
  <div
    id="testElem"
    className="flex w-[254px] flex-col bg-black px-5 pb-16 pt-5 font-primary-bold"
  >
    <div className="flex items-center justify-between">
      <h1 className="text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </h1>
      <button
        type="button"
        aria-label="Settings"
        className="flex cursor-pointer items-center justify-center text-[#b5b5b5]"
      >
        <HiCog size={16} aria-hidden="true" />
      </button>
    </div>

    <p className="mt-[18px] flex items-center gap-[9px] text-[11.5px] leading-[13.92px] text-[#8b9291]">
      <HiChevronUp size={10} aria-hidden="true" />
      From entire frame to a singl...
    </p>

    <h2 className="mt-[76px] flex items-center gap-[5px] pl-[6px] text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
      <HiChevronUp size={12} aria-hidden="true" />
      Add New Design
    </h2>

    <div className="mt-7 flex items-center gap-4">
      <label
        htmlFor="test-card-access-token"
        className="text-[11.5px] leading-[13.92px] text-[#a4a4a3]"
      >
        Personal Access Token
      </label>
      <HiInformationCircle
        size={15}
        aria-hidden="true"
        className="text-[#a4a4a3]"
      />
    </div>
    <input
      id="test-card-access-token"
      readOnly
      placeholder="figd_xxxxxxxxxxxxxxxxxx"
      className="mt-3 h-9 w-full border border-[#a5adad] bg-[#272822] px-2 text-[11.5px] text-[#737470] placeholder:text-[#737470]"
    />

    <div className="mt-3 flex items-center gap-4">
      <label
        htmlFor="test-card-design-url"
        className="text-[11.5px] leading-[13.92px] text-[#a3a3a2]"
      >
        Design URL
      </label>
      <HiInformationCircle
        size={15}
        aria-hidden="true"
        className="text-[#a3a3a2]"
      />
    </div>
    <input
      id="test-card-design-url"
      readOnly
      placeholder="https://www.figma.com/file/:"
      className="mt-3 h-9 w-full border-2 border-[#929291] bg-[#272822] px-2 text-[10.5px] text-[#71726e] placeholder:text-[#71726e]"
    />

    <div className="mt-5 flex gap-[15px] pl-[23px]">
      <button type="button" className={buttonClassName}>
        Awesome
      </button>
      <button type="button" className={buttonClassName}>
        Prepare
      </button>
    </div>

    <h2 className="mt-11 text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </h2>
  </div>
);

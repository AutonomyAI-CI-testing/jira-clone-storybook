import {
  IoChevronUp,
  IoInformationCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[var(--DarkNeutral-100)] p-5"
    >
      <div className="flex items-start justify-between">
        <h1 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
          UI magician Agent
        </h1>
        <IoSettingsOutline
          aria-hidden
          className="h-4 w-4 shrink-0 text-[var(--Neutral400)]"
        />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <IoChevronUp
          aria-hidden
          className="h-2 w-2 shrink-0 text-[var(--DarkNeutral700)]"
        />
        <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--DarkNeutral700)]">
          From entire frame to a singl...
        </span>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <IoChevronUp
          aria-hidden
          className="h-3 w-3 shrink-0 text-[var(--Neutral400)]"
        />
        <h2 className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
          Add New Design
        </h2>
      </div>

      <div className="mt-[28px]">
        <div className="flex items-center gap-2">
          <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--Neutral400)]">
            Personal Access Token
          </span>
          <IoInformationCircleOutline
            aria-hidden
            className="h-[15px] w-[15px] shrink-0 text-[var(--Neutral400)]"
          />
        </div>
        <div className="mt-[10px] flex h-[36px] items-center border border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-[19px]">
          <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--DarkNeutral600)]">
            figd_xxxxxxxxxxxxxxxxxx
          </span>
        </div>
      </div>

      <div className="mt-[13px]">
        <div className="flex items-center gap-2">
          <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--Neutral400)]">
            Design URL
          </span>
          <IoInformationCircleOutline
            aria-hidden
            className="h-[15px] w-[15px] shrink-0 text-[var(--Neutral400)]"
          />
        </div>
        <div className="mt-[9px] flex h-[37px] items-center border-2 border-[var(--DarkNeutral800)] bg-[var(--DarkNeutral200)] px-[20px]">
          <span className="truncate font-primary-bold text-[10.5px] leading-[12.71px] text-[var(--DarkNeutral600)]">
            https://www.figma.com/file/:
          </span>
        </div>
      </div>

      <div className="mt-[23px] flex gap-[16px]">
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--Neutral600)]"
        >
          Awesome
        </button>
        <button
          type="button"
          className="h-[37px] w-[85px] rounded bg-[var(--Orange800)] font-primary-bold text-[11.5px] leading-[13.92px] text-[var(--Neutral600)]"
        >
          Prepare
        </button>
      </div>

      <h2 className="mt-[48px] font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
        Recent Breakdowns
      </h2>
    </div>
  );
};

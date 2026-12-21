import cx from "classix";
import { IoInformationCircleOutline, IoSettingsOutline } from "react-icons/io5";
import { RiArrowUpSLine } from "react-icons/ri";

/**
 * Smoke test for the Figma-to-component path: a static copy of the
 * "UI magician Agent" frame (254x508 at 1x).
 *
 * It takes no props and holds no state, so every string below is fixed and
 * nothing here is interactive. The colours are literals on purpose: the repo's
 * semantic tokens are Atlassian neutrals, and none of them is close enough to
 * this frame's near-black panel, muted orange button or grey-on-black label to
 * bind to.
 */

type FieldProps = {
  label: string;
  value: string;
  /** The frame's two boxes differ in height, border width and value type size. */
  boxClassName: string;
  valueClassName: string;
};

function Field({ label, value, boxClassName, valueClassName }: FieldProps) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <p className="font-primary-bold text-[11.5px] leading-[14px] text-[#a4a4a3]">
          {label}
        </p>
        <IoInformationCircleOutline
          aria-hidden
          className="h-[15px] w-[15px] text-[#a4a4a3]"
        />
      </div>
      <div
        className={cx(
          "mt-2.5 flex w-[211px] items-center bg-[#272822] px-[19px]",
          boxClassName
        )}
      >
        <p className={valueClassName}>{value}</p>
      </div>
    </div>
  );
}

function CardButton({ label }: { label: string }) {
  return (
    <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[#843A17]">
      <span className="font-primary-bold text-[11.5px] leading-[14px] text-[#8c8078]">
        {label}
      </span>
    </div>
  );
}

export function TestCard() {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[#1C1D17] px-5 py-5 font-primary text-[#b5b5b5]"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-primary-bold text-[13.5px] leading-[16px]">
          UI magician Agent
        </h2>
        <IoSettingsOutline aria-hidden className="h-4 w-[14px]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden
          className="h-2 w-2 shrink-0 text-[#8b9291]"
        />
        <p className="font-primary-bold text-[11.5px] leading-[14px] text-[#8b9291]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <RiArrowUpSLine
          aria-hidden
          className="h-2 w-3 shrink-0 text-[#b2b2b1]"
        />
        <h3 className="font-primary-bold text-[13.5px] leading-[16px] text-[#b2b2b1]">
          Add New Design
        </h3>
      </div>

      <div className="mt-7">
        <Field
          label="Personal Access Token"
          value="figd_xxxxxxxxxxxxxxxxxx"
          boxClassName="h-9 border border-[#A5ADAD]"
          valueClassName="text-[11.5px] leading-[14px] text-[#737470]"
        />
      </div>

      <div className="mt-2.5">
        <Field
          label="Design URL"
          value="https://www.figma.com/file/:"
          boxClassName="h-[37px] border-2 border-[#929291]"
          valueClassName="text-[10.5px] leading-[13px] text-[#71726e]"
        />
      </div>

      <div className="ml-6 mt-5 flex gap-4">
        <CardButton label="Awesome" />
        <CardButton label="Prepare" />
      </div>

      <h3 className="mt-[47px] font-primary-bold text-[13.5px] leading-[16px] text-[#b0b0b0]">
        Recent Breakdowns
      </h3>
    </div>
  );
}

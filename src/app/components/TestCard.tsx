import { FiChevronUp, FiInfo, FiSettings } from "react-icons/fi";

/**
 * Static reproduction of the "UI magician Agent" Figma frame, used as a
 * smoke test for the design-to-component path. It takes no props, holds no
 * state and is rendered by no route — see TestCard.stories.tsx.
 *
 * Colors and type sizes are the frame's own values as Tailwind arbitrary
 * values: none of them exists as a semantic token, and this card sits
 * outside the theme system on purpose.
 */
export const TestCard = (): JSX.Element => (
  <div
    id="testElem"
    className="flex min-h-[508px] w-[254px] flex-col bg-[#1c1d17] px-5 py-5"
  >
    <div className="flex items-center justify-between">
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b5b5b5]">
        UI magician Agent
      </span>
      <FiSettings aria-hidden="true" size={16} className="text-[#b5b5b5]" />
    </div>

    <div className="mt-[18px] flex items-center gap-2">
      <FiChevronUp aria-hidden="true" size={12} className="text-[#8b9291]" />
      <span className="truncate font-primary-bold text-[11.5px] leading-[13.92px] text-[#8b9291]">
        From entire frame to a singl...
      </span>
    </div>

    <div className="mt-[77px] flex items-center gap-2">
      <FiChevronUp aria-hidden="true" size={14} className="text-[#b2b2b1]" />
      <span className="font-primary-bold text-[13.5px] leading-[16.34px] text-[#b2b2b1]">
        Add New Design
      </span>
    </div>

    <div className="mt-[28px] flex flex-col gap-3">
      <Field label="Personal Access Token" value="figd_xxxxxxxxxxxxxxxxxx" />
      <Field label="Design URL" value="https://www.figma.com/file/:" />
    </div>

    <div className="mt-[22px] flex gap-[17px] pl-6">
      <ActionButton label="Awesome" />
      <ActionButton label="Prepare" />
    </div>

    <span className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[#b0b0b0]">
      Recent Breakdowns
    </span>
  </div>
);

const Field = ({ label, value }: FieldProps): JSX.Element => (
  <div className="flex flex-col">
    <span className="flex items-center gap-2 font-primary-bold text-[11.5px] leading-[13.92px] text-[#a4a4a3]">
      {label}
      <FiInfo aria-hidden="true" size={15} />
    </span>
    {/* A box, not an input: the card is a reproduction and carries no form state. */}
    <div className="mt-3 flex h-[36px] items-center border border-[#a5adad] bg-[#272822] px-[18px]">
      <span className="font-primary-bold text-[11.5px] leading-[13.92px] text-[#737470]">
        {value}
      </span>
    </div>
  </div>
);

const ActionButton = ({ label }: ActionButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] rounded-[4px] bg-[#843a17] font-primary-bold text-[11.5px] leading-[13.92px] text-[#8c8078]"
  >
    {label}
  </button>
);

interface FieldProps {
  label: string;
  value: string;
}

interface ActionButtonProps {
  label: string;
}

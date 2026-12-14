import { ReactNode, useState } from "react";
import cx from "classix";
import {
  RiArrowUpSLine,
  RiInformationLine,
  RiSettings3Line,
} from "react-icons/ri";

/**
 * A smoke-test card: the "UI magician Agent" panel reproduced from the Test Page
 * Figma frame. It takes no props, owns all of its own state, and is not wired
 * into any route.
 */
export const TestCard = (): JSX.Element => {
  const [isIntroOpen, setIsIntroOpen] = useState(true);
  const [isDesignFormOpen, setIsDesignFormOpen] = useState(true);
  const [accessToken, setAccessToken] = useState("");
  const [designUrl, setDesignUrl] = useState("");

  return (
    <div id="testElem" className="flex w-[254px] flex-col bg-black px-5 pt-5 pb-10">
      <div className="flex items-center justify-between">
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b5b5b5]">
          UI magician Agent
        </span>
        <button
          type="button"
          aria-label="Card settings"
          className="flex cursor-pointer items-center rounded p-0.5 text-[#b5b5b5] hover:bg-[#ffffff1a]"
        >
          <RiSettings3Line size={16} aria-hidden="true" />
        </button>
      </div>

      <CollapsibleHeader
        isOpen={isIntroOpen}
        onToggle={() => setIsIntroOpen((isOpen) => !isOpen)}
        chevronSize={14}
        className="mt-6"
      >
        <span className="truncate font-primary-bold text-[11.5px] leading-4 text-[#8b9291]">
          From entire frame to a singl…
        </span>
      </CollapsibleHeader>

      <CollapsibleHeader
        isOpen={isDesignFormOpen}
        onToggle={() => setIsDesignFormOpen((isOpen) => !isOpen)}
        chevronSize={16}
        className="mt-10"
      >
        <span className="font-primary-bold text-[13.5px] leading-4 text-[#b2b2b1]">
          Add New Design
        </span>
      </CollapsibleHeader>

      {isDesignFormOpen && (
        <div className="mt-5 flex flex-col gap-4">
          <TestField
            id="test-card-access-token"
            label="Personal Access Token"
            placeholder="figd_xxxxxxxxxxxxxxxxxx"
            value={accessToken}
            onChange={setAccessToken}
            fieldClassName="border border-[#a5adad]"
            placeholderClassName="placeholder:text-[#737470]"
          />
          <TestField
            id="test-card-design-url"
            label="Design URL"
            placeholder="https://www.figma.com/file/:"
            value={designUrl}
            onChange={setDesignUrl}
            fieldClassName="border-2 border-[#929291]"
            placeholderClassName="placeholder:text-[#71726e]"
          />
          <div className="mt-2 flex justify-end gap-4">
            <TestButton>Awesome</TestButton>
            <TestButton>Prepare</TestButton>
          </div>
        </div>
      )}

      <span className="mt-12 font-primary-bold text-[13.5px] leading-4 text-[#b0b0b0]">
        Recent Breakdowns
      </span>
    </div>
  );
};

interface CollapsibleHeaderProps {
  isOpen: boolean;
  onToggle: () => void;
  chevronSize: number;
  className?: string;
  children: ReactNode;
}

const CollapsibleHeader = ({
  isOpen,
  onToggle,
  chevronSize,
  className = "",
  children,
}: CollapsibleHeaderProps): JSX.Element => (
  <button
    type="button"
    aria-expanded={isOpen}
    onClick={onToggle}
    className={cx("flex cursor-pointer items-center gap-2.5 text-left", className)}
  >
    <RiArrowUpSLine
      size={chevronSize}
      aria-hidden="true"
      className={cx(
        "shrink-0 transition-transform duration-200",
        !isOpen && "rotate-180"
      )}
    />
    {children}
  </button>
);

interface TestFieldProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  fieldClassName: string;
  placeholderClassName: string;
}

const TestField = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  fieldClassName,
  placeholderClassName,
}: TestFieldProps): JSX.Element => (
  <div className="flex flex-col">
    <label htmlFor={id} className="flex items-center gap-2">
      <span className="font-primary-bold text-[11.5px] leading-4 text-[#a4a4a3]">
        {label}
      </span>
      <RiInformationLine size={15} aria-hidden="true" className="text-[#a4a4a3]" />
    </label>
    <input
      id={id}
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={cx(
        "mt-2.5 h-9 w-full bg-[#272822] px-3 font-primary text-[11.5px] leading-4 text-[#b5b5b5] placeholder:font-primary placeholder:text-[11.5px]",
        fieldClassName,
        placeholderClassName
      )}
    />
  </div>
);

interface TestButtonProps {
  children: ReactNode;
}

const TestButton = ({ children }: TestButtonProps): JSX.Element => (
  <button
    type="button"
    className="h-[37px] w-[85px] cursor-pointer rounded bg-[#843a17] font-primary-bold text-[11.5px] leading-4 text-[#8c8078] transition-colors duration-200 hover:bg-[#9c4520] active:bg-[#6f3013]"
  >
    {children}
  </button>
);

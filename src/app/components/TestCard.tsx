/**
 * A self-contained reproduction of the "UI magician Agent" settings frame from
 * Figma. It takes no props and holds no state: the fields are static markup and
 * the buttons are inert, because nothing behind them exists.
 *
 * Colours come from the raw palette variables declared in `:root`
 * (`src/app/styles/app.css`), not the themed semantic layer, because the frame
 * is a dark UI from another product. Each frame colour is mapped to its nearest
 * declared variable rather than a literal hex.
 */
import type { ReactNode } from "react";
import cx from "classix";

export const TestCard = (): JSX.Element => {
  return (
    <div
      id="testElem"
      className="flex min-h-[508px] w-[254px] flex-col bg-[var(--DarkNeutral0)] px-5 py-5 font-primary"
    >
      <div className="flex items-start justify-between">
        <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
          UI magician Agent
        </p>
        <SettingsGear className="h-4 w-4 text-[var(--Neutral400)]" />
      </div>

      <div className="mt-[18px] flex items-center gap-2">
        <ChevronUp className="h-3 w-3 shrink-0 text-[var(--Neutral500)]" />
        <p className="text-[11.5px] leading-[13.92px] text-[var(--Neutral500)]">
          From entire frame to a singl...
        </p>
      </div>

      <div className="mt-[77px] flex items-center gap-2">
        <ChevronUp className="h-3 w-3 shrink-0 text-[var(--Neutral400)]" />
        <p className="font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
          Add New Design
        </p>
      </div>

      <FieldLabel className="mt-[28px]">Personal Access Token</FieldLabel>
      <FieldFrame>
        <p className="text-[11.5px] leading-[13.92px] text-[var(--Neutral700)]">
          figd_xxxxxxxxxxxxxxxxxx
        </p>
      </FieldFrame>

      <FieldLabel className="mt-[10px]">Design URL</FieldLabel>
      <FieldFrame variant="bolder">
        <p className="text-[10.5px] leading-[12.71px] text-[var(--Neutral700)]">
          https://www.figma.com/file/:
        </p>
      </FieldFrame>

      <div className="mt-[20px] flex justify-center gap-[17px]">
        <CardButton>Awesome</CardButton>
        <CardButton>Prepare</CardButton>
      </div>

      <p className="mt-[47px] font-primary-bold text-[13.5px] leading-[16.34px] text-[var(--Neutral400)]">
        Recent Breakdowns
      </p>
    </div>
  );
};

const FieldLabel = ({ children, className }: FieldLabelProps): JSX.Element => (
  <div className={cx("flex items-center gap-2", className)}>
    <p className="text-[11.5px] leading-[13.92px] text-[var(--DarkNeutral800)]">
      {children}
    </p>
    <InfoMark className="h-[15px] w-[15px] shrink-0 text-[var(--DarkNeutral800)]" />
  </div>
);

/**
 * The two fields differ only in their border weight, which is how the frame
 * draws them.
 */
const FieldFrame = ({
  children,
  variant = "default",
}: FieldFrameProps): JSX.Element => (
  <div
    className={cx(
      "mt-[10px] flex w-full items-center bg-[var(--DarkNeutral200)] px-[19px]",
      variant === "bolder"
        ? "h-[41px] border-2 border-[var(--Neutral500)]"
        : "h-[39px] border border-[var(--DarkNeutral800)]"
    )}
  >
    {children}
  </div>
);

const CardButton = ({ children }: CardButtonProps): JSX.Element => (
  <div className="flex h-[37px] w-[85px] items-center justify-center rounded bg-[var(--Orange800)]">
    <p className="text-[11.5px] leading-[13.92px] text-[var(--Neutral600)]">
      {children}
    </p>
  </div>
);

const ChevronUp = ({ className }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M3 10.5L8 5.5L13 10.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoMark = ({ className }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="8" cy="4.8" r="0.9" fill="currentColor" />
    <path
      d="M8 7.4V11.4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const SettingsGear = ({ className }: GlyphProps): JSX.Element => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.11A1.7 1.7 0 0 0 8.9 19.3a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1.03H3a2 2 0 1 1 0-4h.11A1.7 1.7 0 0 0 4.7 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1.03-1.56V3a2 2 0 1 1 4 0v.11a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.56 1.03H21a2 2 0 1 1 0 4h-.11A1.7 1.7 0 0 0 19.4 15Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface GlyphProps {
  className?: string;
}

interface FieldLabelProps {
  children: string;
  className?: string;
}

interface FieldFrameProps {
  children: ReactNode;
  variant?: "default" | "bolder";
}

interface CardButtonProps {
  children: string;
}

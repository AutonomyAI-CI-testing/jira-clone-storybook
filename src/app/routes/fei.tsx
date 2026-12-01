import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page, deliberately outside the main layout: it shows nothing but
// the word "Fei", centred on a plain white background. Its colours are fixed
// literals rather than theme tokens on purpose, so the page keeps its white
// ground and its red word whichever theme the app is using.
export default function FeiRoute(): JSX.Element {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-9xl leading-none text-[#ca3521]">
        Fei
      </h1>
    </div>
  );
}

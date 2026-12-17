import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      {/* This page is deliberately theme-independent: a fixed white background
          and a fixed red. The --color-font-danger alias would turn pale salmon
          in the dark, lava and lime themes and lose its contrast on white. */}
      <h1 className="font-primary-black text-7xl text-[#ae2a19]">Fei</h1>
    </div>
  );
}

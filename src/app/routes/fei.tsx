import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// This page is deliberately theme-independent, so its colours are literals
// rather than theme tokens: on a white background the danger token is a pale
// red in the dark, lava and lime themes. The value is the system's red.
export default function FeiRoute() {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </div>
  );
}

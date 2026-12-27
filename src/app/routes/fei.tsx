import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// The background is fixed white rather than the themed elevation surface, so
// this page keeps its white backdrop in every theme. The word's red comes from
// the accent-red token, whose darkest theme step (Red500) still clears the 3:1
// large-text contrast bar on white, unlike text-font-danger, which drops to
// Red300 in dark/lava/lime.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-icon-accent-red">Fei</h1>
    </div>
  );
}

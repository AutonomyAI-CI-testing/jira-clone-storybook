import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    // The page keeps a white background in every theme, so it pins the light
    // theme for its own subtree: the semantic red stays legible on white
    // instead of resolving to the dark theme's pale red.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}

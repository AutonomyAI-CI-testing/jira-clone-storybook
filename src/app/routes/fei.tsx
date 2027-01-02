import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a single word centred on a white canvas, independent of
// the app shell and of the active theme. The red is taken from the raw ramp
// (theme-independent) rather than --color-font-danger, which would resolve to
// a pale red in the dark and lava themes and lose contrast on the fixed white.
export default function FeiRoute() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}

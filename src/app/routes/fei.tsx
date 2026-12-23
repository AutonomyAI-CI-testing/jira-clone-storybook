import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// This page is deliberately theme-independent: it always paints its own white
// background, so it also pins the light theme scope. Otherwise a dark-theme
// visitor would get the dark theme's semantic tokens (e.g. a pale red on
// white) on a surface that never turns dark.
export default function FeiRoute() {
  return (
    <div className="light grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-font-danger">
        Fei
      </h1>
    </div>
  );
}

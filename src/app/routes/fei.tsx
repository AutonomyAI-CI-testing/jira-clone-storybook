import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// This page is deliberately theme-independent: a fixed white background with
// the design system's red on top. The semantic token (--color-font-danger)
// lightens to Red300 in the dark skins, which would wash out on white, so the
// red is pinned to the palette's Red700 instead.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#ca3521]">Fei</h1>
    </div>
  );
}

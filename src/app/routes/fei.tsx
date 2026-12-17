import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Plain, theme-independent page: white background with a single centered word.
// The word uses a fixed red from the palette rather than the themeable
// text-font-danger token, so it stays the same red on the always-white page.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red700)]">
        Fei
      </h1>
    </div>
  );
}

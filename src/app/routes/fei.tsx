import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Intentionally theme-independent: a plain white surface with a fixed red
// word, so the page reads the same in every app theme. That is why the palette
// value is used directly instead of a themed --color-font-* role.
export default function FeiRoute() {
  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}

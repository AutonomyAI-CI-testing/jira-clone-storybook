import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// Standalone page: a plain white surface with the wordmark centered on it.
// It sits outside the main layout on purpose, so nothing else is rendered
// around it. The wordmark's colour is fixed on purpose: it uses the raw
// palette ramp rather than a --color-* alias, so the page looks the same in
// every theme instead of shifting with the active one.
export default function FeiRoute() {
  return (
    <div className="grid min-h-screen place-items-center bg-white">
      <h1 className="font-primary-black text-5xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}

import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately plain page: a white background and a single word centered
// on it. It sits outside the main layout so nothing else is rendered, and it
// names the palette colours directly instead of the semantic theme tokens so
// it stays white whichever theme the visitor has selected.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-[color:var(--Red600)]">
        Fei
      </h1>
    </div>
  );
}

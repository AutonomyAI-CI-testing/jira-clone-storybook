import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: a pinned white ground with a single centred wordmark.
// It deliberately ignores the active theme so the background stays white
// and the word stays black in every one of the app's colour schemes.
export default function FeiRoute() {
  return (
    <div className="flex h-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}

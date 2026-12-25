import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: it sits outside the main layout on purpose, so it renders
// only a white page with the word "Fei" and none of the app shell around it.
// The white/black pair and the type size are literal rather than design-system
// values because the page is asked to stay white and black in every theme, with
// nothing else on it to size the word against.
export default function FeiRoute() {
  return (
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </div>
  );
}

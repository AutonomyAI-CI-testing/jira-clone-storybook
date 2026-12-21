import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

// A deliberately theme-independent splash page: white surface and black ink in
// every theme, so the palette tokens are not used here.
export default function FeiRoute() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white text-black">
      <h1 className="font-primary-black text-8xl">Fei</h1>
    </div>
  );
}

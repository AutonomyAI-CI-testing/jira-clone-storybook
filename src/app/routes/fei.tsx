import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: white background, "Fei" centered, nothing else.
// Colour is fixed rather than themed: the page is deliberately outside the
// app's theme system, so it reads the same in every theme. #e34935 is the
// repo's Red600, the red used by border-danger / icon-accent-red.
export default function FeiRoute() {
  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-[#e34935]">Fei</h1>
    </div>
  );
}

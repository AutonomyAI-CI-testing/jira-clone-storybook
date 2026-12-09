import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Intentionally theme-agnostic: absolute white and black so the page looks the
// same whichever theme the app is in.
export default function FeiRoute() {
  return (
    <main className="flex min-h-screen bg-white flex-center">
      <h1 className="font-primary-black text-8xl text-black">Fei</h1>
    </main>
  );
}

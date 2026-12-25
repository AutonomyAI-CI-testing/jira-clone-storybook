import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// Standalone page: deliberately outside the themed app shell, so it stays
// white with red text no matter which theme is selected. Pinning the light
// theme keeps the red on its light value, the legible one on a white page.
export default function FeiRoute() {
  return (
    <main className="light flex min-h-screen items-center justify-center bg-white">
      <h1 className="font-primary-black text-7xl text-font-danger">Fei</h1>
    </main>
  );
}

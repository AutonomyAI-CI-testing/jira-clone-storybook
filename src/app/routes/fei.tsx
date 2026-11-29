import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  // The background is a fixed white in every theme, so the page pins the light
  // token set: a theme-aware red would wash out on white in the dark themes.
  return (
    <div className="light flex h-full w-full bg-white flex-center">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}

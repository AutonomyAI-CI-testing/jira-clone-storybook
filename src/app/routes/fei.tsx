import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    // The page keeps the same look in every theme, so it pins itself to the
    // light token scope: `light` re-declares the tokens on this element, which
    // keeps `bg-elevation-surface` white and `text-font-danger` the light-theme
    // red even when the app is in dark, lava, lime or barbie.
    <div className="light flex h-full items-center justify-center bg-elevation-surface">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}

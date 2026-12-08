import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    // The page is deliberately theme-independent (a white sheet whatever theme
    // the app is in), so it pins the light palette instead of inheriting the
    // root theme class.
    <div className="light flex h-full flex-center bg-white">
      <h1 className="font-primary-black text-7xl text-font-danger">Fei</h1>
    </div>
  );
}

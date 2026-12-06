import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  // The page is deliberately off-theme (a literal white canvas), so it pins
  // itself to the light theme and its red stays legible on white.
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-8xl text-font-danger">Fei</h1>
    </div>
  );
}

import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  // The page is deliberately theme-independent (always white), so it pins the
  // light theme to keep the red text legible whatever theme the app is in.
  return (
    <div className="light flex h-full items-center justify-center bg-white">
      <p className="font-primary-black text-5xl text-font-danger">Fei</p>
    </div>
  );
}

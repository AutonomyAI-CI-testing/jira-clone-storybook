import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    // The page is a fixed light surface: its background stays white whatever
    // theme the app is in, so the `light` class pins the design tokens here too
    // and the text keeps the same red in every theme.
    <div className="light flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-font-danger">Fei</h1>
    </div>
  );
}

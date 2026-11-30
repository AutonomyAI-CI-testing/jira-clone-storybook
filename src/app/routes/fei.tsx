import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [{ title: "Fei" }];
};

export default function FeiRoute() {
  return (
    // The page is intentionally theme-independent: it stays white with black
    // text in every theme, which no semantic token provides (elevation-surface
    // flips with the theme). `bg-white` / `text-black` come from the palette
    // declared in tailwind.config.js.
    <div className="flex h-full items-center justify-center bg-white">
      <h1 className="font-primary-black text-5xl text-black">Fei</h1>
    </div>
  );
}

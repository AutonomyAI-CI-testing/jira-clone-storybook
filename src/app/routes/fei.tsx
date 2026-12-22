import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

export default function FeiRoute() {
  return (
    <main className="grid h-full place-items-center bg-white">
      {/* The page keeps a white surface in every theme, so the word uses the
          status red, which stays red across themes. `text-font-danger` is the
          red for body copy, but it turns pale in the dark, lava and lime
          themes because it is tuned for dark surfaces. */}
      <h1 className="font-primary-black text-5xl text-icon-accent-red">Fei</h1>
    </main>
  );
}

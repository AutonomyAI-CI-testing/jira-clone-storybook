import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => [{ title: "Fei" }];

// The white background is deliberately fixed rather than a themeable surface
// token, so the page stays white in every theme. The word itself uses the
// design system's red text token.
export default function FeiRoute() {
  return (
    <div className="grid h-full place-items-center bg-white">
      <h1 className="font-primary-black text-5xl leading-none text-font-danger">
        Fei
      </h1>
    </div>
  );
}
